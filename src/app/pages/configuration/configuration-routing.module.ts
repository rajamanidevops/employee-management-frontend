// src/app/pages/configuration/configuration-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConfigurationComponent } from '../../configuration/configuration.component';
import { EmployeeComponent } from '../../employee/employee.component';
import { DepartmentComponent } from '../../department/department.component';

const routes: Routes = [
  {
    path: '',
    component: ConfigurationComponent,
    children: [
      { path: 'employee', component: EmployeeComponent },
      { path: 'department', component: DepartmentComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConfigurationRoutingModule { }
