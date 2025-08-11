// ...existing code...
import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { Trace } from '../../models/trace.model';

interface TraceNode {
  traceId: string;
  spanId: string;
  eventName?: string;
  eventType?: string;
  errorLog?: string;
  existsLog?: string;
  insertTimestamp?: Date;
  count?: number;
}

@Component({
  selector: 'app-trace-graph',
  templateUrl: './trace-graph.component.html',
  styleUrls: ['./trace-graph.component.css']
})
export class TraceGraphComponent implements OnInit, OnChanges {
  @Input() traces: Trace[] = [];
  nodes: TraceNode[] = [];

  // Returns array of { node, x, y, index, row } where a new row starts when eventType changes
  get nodePositions() {
    const nodeXSpacing = 120;
    const rowYSpacing = 100;
    let positions: any[] = [];
    let currentRow = 0;
    let lastEventType = this.nodes.length > 0 ? this.nodes[0].eventType : null;
    let col = 0;
    this.nodes.forEach((node, i) => {
      if (i > 0 && node.eventType !== lastEventType) {
        currentRow++;
        col = 0;
        lastEventType = node.eventType;
      }
      positions.push({
        node,
        x: 100 + col * nodeXSpacing,
        y: 100 + currentRow * rowYSpacing,
        index: i,
        row: currentRow
      });
      col++;
    });
    return positions;
  }

  @Output() nodeSelected = new EventEmitter<Trace>();

  onNodeClick(index: number): void {
    if (this.nodes && this.traces && this.traces[index]) {
      this.nodeSelected.emit(this.traces[index]);
    }
  }

  // Helper for template to avoid Math usage in template
  getNodeLabelY(y: number): number {
    return y + 28;
  }

  // Helper to get time difference label between two nodes
  getTimeDiffLabel(i: number): string | null {
    if (!this.nodes[i] || !this.nodes[i+1]) return null;
    const t1 = this.nodes[i].insertTimestamp instanceof Date ? this.nodes[i].insertTimestamp : (this.nodes[i].insertTimestamp ? new Date(this.nodes[i].insertTimestamp as any) : undefined);
    const t2 = this.nodes[i+1].insertTimestamp instanceof Date ? this.nodes[i+1].insertTimestamp : (this.nodes[i+1].insertTimestamp ? new Date(this.nodes[i+1].insertTimestamp as any) : undefined);
    if (!t1 || !t2) return null;
    const diffMs = t2.getTime() - t1.getTime();
    if (diffMs < 1000) return '<1s';
    if (diffMs < 60000) return Math.round(diffMs/1000) + 's';
    return Math.round(diffMs/60000) + 'm';
  }

  // Helper to generate SVG arc path for circular arrow
  getArcPath(x1: number, y1: number, x2: number, y2: number): string {
    // Use node radius 20 for correct offset
    const nodeRadius = 20;
    const startX = x1 + nodeRadius; // right edge of last node in row
    const startY = y1;
    const endX = x2 - nodeRadius; // left edge of first node in next row
    const endY = y2;
    // Calculate rx, ry for a nice round arc
    const dx = endX - startX;
    const dy = endY - startY;
    const rx = Math.max(Math.abs(dx) / 1.5 + 40, 60);
    const ry = Math.max(60, Math.abs(dy) / 1.5 + 40);
    // Sweep flag 1 for arc above
    return `M ${startX} ${startY} A ${rx} ${ry} 0 0 1 ${endX} ${endY}`;
  }

  // No swimlane grouping needed for timestamp order

  get svgWidth(): number {
    return 100 + this.nodes.length * 120 + 100;
  }

  get svgHeight(): number {
    // Height depends on number of rows (dynamic vertical extension)
    const rowYSpacing = 100;
    const baseY = 100;
    const rows = this.nodePositions.length > 0 && this.nodePositions[0].row !== undefined
      ? Math.max(...this.nodePositions.map(p => p.row)) + 1
      : 1;
    return baseY + rows * rowYSpacing;
  }

  ngOnInit(): void {
    this.prepareNodes();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['traces']) {
      this.prepareNodes();
    }
  }

  prepareNodes(): void {
    const map = new Map<string, TraceNode>();
    (this.traces || [])
      .filter(t => t.traceId && t.spanId)
      .forEach(t => {
        const key = `${t.traceId}|${t.spanId}|${t.eventType}`;
        if (!map.has(key)) {
          map.set(key, {
            traceId: t.traceId!,
            spanId: t.spanId!,
            eventName: t.eventName,
            eventType: t.eventType,
            errorLog: t.errorLog,
            existsLog: t.existsLog,
            insertTimestamp: t.insertTimestamp instanceof Date
              ? t.insertTimestamp
              : t.insertTimestamp
                ? new Date(t.insertTimestamp as any)
                : t.transactionDt
                  ? new Date(t.transactionDt as any)
                  : undefined,
            count: 1
          });
        } else {
          const node = map.get(key)!;
          node.count = (node.count || 1) + 1;
        }
      });
    this.nodes = Array.from(map.values()).sort((a, b) => {
      const aTime = a.insertTimestamp ? a.insertTimestamp.getTime() : 0;
      const bTime = b.insertTimestamp ? b.insertTimestamp.getTime() : 0;
      return aTime - bTime;
    });
  }
}
