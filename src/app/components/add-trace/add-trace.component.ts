import { Component } from '@angular/core';
import { Trace } from '../../models/trace.model';
import { TraceService } from '../../services/trace.service';

@Component({
  selector: 'app-add-trace',
  templateUrl: './add-trace.component.html',
  styleUrl: './add-trace.component.css'
})
export class AddTraceComponent {
trace: Trace = {
  eventName: '',
  traceId: '',
  spanId: '',
  entryLog: '',
  existsLog: '',
  errorLog: ''
};
  submitted = false;

  constructor(private traceService: TraceService) {}

  saveTrace() {
    const data = {
      eventName: this.trace.eventName,
      traceId: this.trace.traceId,
      spanId: this.trace.spanId,
      entryLog: this.trace.entryLog,
      existsLog: this.trace.existsLog,
      errorLog: this.trace.errorLog
    };
    this.traceService.create(data).subscribe({
      next: (res) => {
        console.log(res);
        this.submitted = true;
      },
      error: (e) => console.error(e)
    });
    console.log('Trace saved:', this.trace);
    this.submitted = true;
  }

  newTrace() {
    this.submitted = false;
    this.trace = {
      eventName: '',
      traceId: '',
      spanId: '',
      entryLog: '',
      existsLog: '',
      errorLog: ''
    };
  }
}
