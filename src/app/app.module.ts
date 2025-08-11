import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AddTraceComponent } from './components/add-trace/add-trace.component';
import { TraceListComponent } from './components/trace-list/trace-list.component';
import { TraceEventNameFilterPipe } from './pipes/trace-event-name-filter.pipe';
import { TraceGraphComponent } from './components/trace-graph/trace-graph.component';
import { TraceLogDetailsComponent } from './components/trace-log-details/trace-log-details.component';
import { FooterComponent } from './components/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    AddTraceComponent,
    TraceListComponent,
    TraceEventNameFilterPipe,
    TraceGraphComponent,
    TraceLogDetailsComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
