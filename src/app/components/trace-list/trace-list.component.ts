import { Component, OnInit } from '@angular/core';
import { Trace } from '../../models/trace.model';
import { TraceService } from '../../services/trace.service';

@Component({
  selector: 'app-trace-list',
  templateUrl: './trace-list.component.html',
  styleUrls: ['./trace-list.component.css']
})

export class TraceListComponent implements OnInit {
  traces: Trace[] = [];
  currentTrace: Trace = {};
  currentIndex = -1;
  traceId = '';

  // Pagination
  page = 1;
  pageSize = 5;

  selectedGraphTrace: Trace | null = null;

  constructor(private traceService: TraceService) { }

  ngOnInit(): void {
    this.retrieveTraces();
  }

  onGraphNodeSelected(trace: Trace) {
    this.selectedGraphTrace = trace;
  }

  get pagedTraces(): Trace[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredTraces.slice(start, start + this.pageSize);
  }

  get filteredTraces(): Trace[] {
    // Always show nodes for a single traceId
    let id = this.traceId;
    if (!id && this.traces.length > 0 && this.traces[0].traceId) {
      id = this.traces[0].traceId;
      this.traceId = id;
    }
    if (!id) {
      return [];
    }
    return this.traces.filter(trace =>
      trace.traceId && trace.traceId.toLowerCase() === id.toLowerCase()
    );
  }

  get totalPages(): number {
    return Math.ceil(this.filteredTraces.length / this.pageSize) || 1;
  }

  setPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.page = page;
  }

  retrieveTraces(): void {
    this.traceService.getAll()
      .subscribe({
        next: (data) => {
          // Map API fields to Trace model and convert date strings to Date objects
          this.traces = (data || []).map((t: any) => ({
            ...t,
            insertTimestamp: t.insertTimestamp ? new Date(t.insertTimestamp) : (t.insertTimestmp ? new Date(t.insertTimestmp) : undefined),
            transactionDt: t.transactionDt ? new Date(t.transactionDt) : undefined
          }));
          this.page = 1;
          // By default, show only the first traceId's traces in the graph
          if (this.traces.length > 0 && this.traces[0].traceId) {
            this.traceId = this.traces[0].traceId;
          }
          // Show first node's log details by default
          const firstTrace = this.filteredTraces[0];
          this.selectedGraphTrace = firstTrace ? firstTrace : null;
          console.log(this.traces);
        },
        error: (e) => console.error(e)
      });
  }

  refreshList(): void {
    this.retrieveTraces();
    this.currentTrace = {};
    this.currentIndex = -1;
  }

  setActiveTrace(trace: Trace, index: number): void {
    this.currentTrace = {};
    this.currentIndex = index;
  }

  removeAllTraces(): void {
    this.traceService.deleteAll()
      .subscribe({
        next: (res) => {
          console.log(res);
          this.refreshList();
        },
        error: (e) => console.error(e)
      });
  }

  searchByTraceId(): void {
    this.currentTrace = {};
    this.currentIndex = -1;
    this.page = 1;
    this.traceService.findByEventByTraceId(this.traceId)
      .subscribe({
        next: (data) => {
          // Map API fields to Trace model and convert date strings to Date objects
          this.traces = (data || []).map((t: any) => ({
            ...t,
            insertTimestamp: t.insertTimestamp ? new Date(t.insertTimestamp) : (t.insertTimestmp ? new Date(t.insertTimestmp) : undefined),
            transactionDt: t.transactionDt ? new Date(t.transactionDt) : undefined
          }));
          this.page = 1;
          // Show first node's log details by default after search
          const firstTrace = this.filteredTraces[0];
          this.selectedGraphTrace = firstTrace ? firstTrace : null;
          console.log(this.traces);
        },
        error: (e) => console.error(e)
      });
  }
}
