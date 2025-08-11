import { Pipe, PipeTransform } from '@angular/core';
import { Trace } from '../models/trace.model';

@Pipe({
  name: 'traceEventNameFilter'
})
export class TraceEventNameFilterPipe implements PipeTransform {
  transform(traces: Trace[] = [], eventName: string = ''): Trace[] {
    if (!eventName) {
      return traces;
    }
    return traces.filter(trace =>
      trace.eventName && trace.eventName.toLowerCase().includes(eventName.toLowerCase())
    );
  }
}
