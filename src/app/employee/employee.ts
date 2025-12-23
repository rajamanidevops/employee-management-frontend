import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';

import { EmployeeService } from './employee.service';
import { EmployeeDialog } from './employee.dialog';
import { Employee } from './employee.model';
import { ConfirmDialog } from '../shared/confirm-dialog';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,

    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,

    MatTableModule,
    MatPaginatorModule,
    MatSortModule
  ],
  templateUrl: './employee.html',
  styleUrls: ['./employee.css']
})
export class EmployeeComponent implements AfterViewInit {

  /** SEARCH */
  search = '';

  /** TABLE */
  displayedColumns: string[] = ['id', 'name', 'email', 'department', 'actions'];
  dataSource = new MatTableDataSource<Employee>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private service: EmployeeService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  /** TABLE INIT */
  ngAfterViewInit(): void {
    this.loadTable();
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

loadTable() {
  this.service.getAll().subscribe(data => {
    this.dataSource.data = data;
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  });
}




  applyFilter() {
    this.dataSource.filter = this.search.trim().toLowerCase();
  }

  /** ADD */
  add() {
  this.dialog.open(EmployeeDialog, {
    width: '420px',
    disableClose: true,
    panelClass: 'no-scroll-dialog'
  })
  .afterClosed()
  .subscribe(res => {
    if (res) {
      this.service.add(res).subscribe(() => {
        this.loadTable();
        this.snack.open('Employee added successfully', 'OK', { duration: 3000 });
      });
    }
  });
}


  /** EDIT */
edit(emp: Employee) {
  this.dialog.open(EmployeeDialog, {
    width: '420px',
    disableClose: true,
    data: emp
  })
  .afterClosed()
  .subscribe(res => {
    if (res) {
      console.log('UPDATE PAYLOAD:', res);
      this.service.update(res).subscribe(() => {
  this.loadTable();
  this.snack.open('Employee updated successfully', 'OK', {
    duration: 3000
  });
});

    }
  });
}




  /** DELETE */
  delete(id: number) {
  this.dialog.open(ConfirmDialog, { width: '360px' })
    .afterClosed()
    .subscribe(ok => {
      if (ok) {
        this.service.delete(id).subscribe(() => {
          this.loadTable();
          this.snack.open('Employee deleted', 'OK', { duration: 3000 });
        });
      }
    });
}

}































