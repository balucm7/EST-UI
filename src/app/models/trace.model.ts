export class Trace {
  id?: any;
  eventName?: string;
  eventType?: string;
  traceId?: string;
  spanId?: string;
  entryLog?: string;
  existsLog?: string;
  errorLog?: string;
  transactionDt?: Date; // JavaScript Date object
  insertTimestamp?: Date; // JavaScript Date object for graph and log details
}