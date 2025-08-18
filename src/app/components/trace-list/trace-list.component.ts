import { Component, OnInit } from '@angular/core';
import { Trace } from '../../models/trace.model';
import { TraceService } from '../../services/trace.service';

@Component({
  selector: 'app-trace-list',
  templateUrl: './trace-list.component.html',
  styleUrls: ['./trace-list.component.css']
})

export class TraceListComponent implements OnInit {
  top10Traces: Trace[] = [];
  selectedTraceIdTraces: Trace[] = [];
  traces: Trace[] = [];
  currentTrace: Trace = {};
  currentIndex = -1;
  traceId = '';

  // Pagination removed

    // Pagination
    pageSize = 5;
    currentPage = 1;
    get totalPages(): number {
      return Math.ceil(this.top10Traces.length / this.pageSize);
    }
    getPagedTraces(): Trace[] {
      const start = (this.currentPage - 1) * this.pageSize;
      return this.top10Traces.slice(start, start + this.pageSize);
    }
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    }
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    }
    goToPage(page: number) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
      }
    }

  selectedGraphTrace: Trace | null = null;
  constructor(private traceService: TraceService) { }

  ngOnInit(): void {
    this.retrieveTraces();
  }

  onGraphNodeSelected(trace: Trace) {
    this.selectedGraphTrace = trace;
  }

  // Removed pagedTraces, filteredTraces, totalPages, setPage

  retrieveTraces(): void {
    this.traceService.findTop10Traces()
      .subscribe({
        next: (data) => {
          this.top10Traces = (data || []).map((t: any) => ({
            ...t,
            insertTimestamp: t.insertTimestamp ? new Date(t.insertTimestamp) : (t.insertTimestmp ? new Date(t.insertTimestmp) : undefined),
            transactionDt: t.transactionDt ? new Date(t.transactionDt) : undefined
          }));
          // Do not set traceId or selectedGraphTrace here; let row click control graph
          console.log(this.top10Traces);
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
    this.currentTrace = trace;
    this.currentIndex = index;
    this.traceId = trace.traceId || '';
    // Call findByEventByTraceId and show trace graph with response
    this.traceService.findByEventByTraceId(this.traceId)
      .subscribe({
        next: (data) => {
          this.selectedTraceIdTraces = (data || []).map((t: any) => ({
            ...t,
            insertTimestamp: t.insertTimestamp ? new Date(t.insertTimestamp) : (t.insertTimestmp ? new Date(t.insertTimestmp) : undefined),
            transactionDt: t.transactionDt ? new Date(t.transactionDt) : undefined
          }));
          // Show trace graph for selected traceId
          this.selectedGraphTrace = this.selectedTraceIdTraces.length > 0 ? this.selectedTraceIdTraces[0] : null;
        },
        error: (e) => console.error(e)
      });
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
    // Clear previous traces to force graph update
    this.selectedTraceIdTraces = [];
    this.traceService.findByEventByTraceId(this.traceId)
      .subscribe({
        next: (data) => {
          this.selectedTraceIdTraces = (data || []).map((t: any) => ({
            ...t,
            insertTimestamp: t.insertTimestamp ? new Date(t.insertTimestamp) : (t.insertTimestmp ? new Date(t.insertTimestmp) : undefined),
            transactionDt: t.transactionDt ? new Date(t.transactionDt) : undefined
          }));
          // Show trace graph for searched traceId
          this.selectedGraphTrace = this.selectedTraceIdTraces.length > 0 ? this.selectedTraceIdTraces[0] : null;
          console.log(this.selectedTraceIdTraces);
        },
        error: (e) => console.error(e)
      });
  }
}
