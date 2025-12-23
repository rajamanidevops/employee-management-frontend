import { Component } from '@angular/core';
import { EmployeeComponent } from './employee/employee';
import { MatToolbarModule } from '@angular/material/toolbar';


@Component({
selector: 'app-root',
standalone: true,
imports: [EmployeeComponent, MatToolbarModule],
template: `
<mat-toolbar color="primary">Employee Management</mat-toolbar>
<div style="padding:20px">
<app-employee></app-employee>
</div>
`
})
export class AppComponent {}















