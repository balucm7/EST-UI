
import { Component, Input } from '@angular/core';
import { Trace } from '../../models/trace.model';
import { TraceService } from '../../services/trace.service';

@Component({
  selector: 'app-trace-log-details',
  templateUrl: './trace-log-details.component.html',
  styleUrls: ['./trace-log-details.component.css']
})
export class TraceLogDetailsComponent {
  @Input() trace: Trace | null = null;
  @Input() traceId: string | null = null;
  allLogs: Trace[] | null = null;
  showAll: boolean = false;

  constructor(private traceService: TraceService) {}


  toggleAllLogs() {
    if (!this.showAll && this.trace && this.trace.traceId) {
      this.traceService.findByEventByTraceId(this.trace.traceId).subscribe(logs => {
        this.allLogs = logs;
        this.showAll = true;
      });
    } else {
      this.showAll = false;
    }
  }

  get allLogsCombined(): string {
    if (!this.allLogsSorted) return '';
    return this.allLogsSorted
      .map(l => {
        const lines: string[] = [];
        const ts = l.insertTimestamp || l.transactionDt || '';
        const idInfo = `TraceId: ${l.traceId} | SpanId: ${l.spanId}`;
        if (l.entryLog) lines.push(`[${ts}] ${idInfo} | entry: ${l.entryLog}`);
        if (l.existsLog) lines.push(`[${ts}] ${idInfo} | exists: ${l.existsLog}`);
        if (l.errorLog) lines.push(`[${ts}] ${idInfo} | error: ${l.errorLog}`);
        return lines.join('\n');
      })
      .join('\n');
  }

  get allLogsSorted(): Trace[] | null {
    if (!this.allLogs) return null;
    // Sort by insertTimestamp, fallback to transactionDt
    return [...this.allLogs].sort((a, b) => {
      const ta = new Date(a.insertTimestamp || a.transactionDt || 0).getTime();
      const tb = new Date(b.insertTimestamp || b.transactionDt || 0).getTime();
      return ta - tb;
    });
  }
}
