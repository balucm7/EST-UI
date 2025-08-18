import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trace } from '../models/trace.model';

const baseUrl = 'http://localhost:8080/api/event/trace';

@Injectable({
  providedIn: 'root'
})
export class TraceService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<Trace[]> {
    return this.http.get<Trace[]>(baseUrl);
  }

  get(id: any): Observable<Trace> {
    return this.http.get<Trace>(`${baseUrl}/${id}`);
  }

  create(data: any): Observable<any> {
    return this.http.post(baseUrl, data);
  }

  update(id: any, data: any): Observable<any> {
    return this.http.put(`${baseUrl}/${id}`, data);
  }

  delete(id: any): Observable<any> {
    return this.http.delete(`${baseUrl}/${id}`);
  }

  deleteAll(): Observable<any> {
    return this.http.delete(baseUrl);
  }

  /**
   * @deprecated Use findByEventByTraceId instead
   */
  findByEventName(eventName: string): Observable<Trace[]> {
    return this.http.get<Trace[]>(`${baseUrl}?eventName=${eventName}`);
  }

  findTop10Traces(): Observable<Trace[]> {
    return this.http.get<Trace[]>(`${baseUrl}`+'/top10-unique-traceids');
  }

  findByEventByTraceId(traceId: string): Observable<Trace[]> {
    return this.http.get<Trace[]>(`${baseUrl}?traceId=${traceId}`);
  }
}