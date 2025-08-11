import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddTraceComponent } from './components/add-trace/add-trace.component';
import { TraceListComponent } from './components/trace-list/trace-list.component';

const routes: Routes = [
  { path: 'add-trace', component: AddTraceComponent },
  { path: 'trace-list', component: TraceListComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
