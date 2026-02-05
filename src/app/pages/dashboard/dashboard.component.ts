import {
  Component,
  AfterViewInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from './dashboard.service';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements AfterViewInit, OnDestroy {

  totalEmployees = 0;
  totalDepartments = 0;

  employeesByDepartment: Record<string, number> = {};
  departmentKeys: string[] = [];

  pieChart?: Chart;
  barChart?: Chart;

  readonly colors = [
    '#2196F3',
    '#4CAF50',
    '#FF9800',
    '#E91E63',
    '#9C27B0',
    '#00BCD4',
    '#795548',
    '#607D8B'
  ];

  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef
  ) {}

  /* 🔥 IMPORTANT: load data after view is ready */
  ngAfterViewInit(): void {
    this.loadDashboard();
  }

  ngOnDestroy(): void {
    this.destroyCharts();
  }

  private loadDashboard(): void {
    this.dashboardService.getDashboardData().subscribe({
      next: (data) => {
        this.totalEmployees = data.totalEmployees;
        this.totalDepartments = data.totalDepartments;

        this.employeesByDepartment = data.employeesByDepartment || {};
        this.departmentKeys = Object.keys(this.employeesByDepartment);

        /* Ensure DOM updates before chart render */
        this.cdr.detectChanges();

        /* Small delay avoids blank chart issue */
        setTimeout(() => this.renderCharts(), 0);
      },
      error: (err) => {
        console.error('Dashboard load failed', err);
      }
    });
  }

  private renderCharts(): void {
    this.destroyCharts();

    const labels = this.departmentKeys;
    const values = Object.values(this.employeesByDepartment);

    /* PIE CHART */
    this.pieChart = new Chart('pieChart', {
      type: 'pie',
      data: {
        labels,
        datasets: [{
          data: values,
          backgroundColor: this.colors,
          borderColor: 'black',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1,   // 🔥 keeps perfect circle
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#000',
              boxWidth: 14,
              padding: 14,
              font: { size: 12 }
            }
          },
          tooltip: {
            bodyFont: { size: 13 }
          }
        }
      }
    });

    /* BAR CHART */
    this.barChart = new Chart('barChart', {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          data: values,
          backgroundColor: this.colors,
          borderColor: 'black',   // white border around bars
          borderWidth: 1.5,
          borderRadius: 6,
          maxBarThickness: 28
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false, // 🔥 fills card height
        plugins: {
          legend: { display: false },
          tooltip: {
            bodyFont: { size: 13 }
          }
        },
        scales: {
          x: {
            ticks: {
              color: '#000',
              font: { size: 11 }
            },
            grid: { display: false }
          },
          y: {
            beginAtZero: true,
            ticks: {
              color: '#000',
              stepSize: 1,
              font: { size: 11 }
            }
          }
        }
      }
    });
  }

  private destroyCharts(): void {
    if (this.pieChart) {
      this.pieChart.destroy();
      this.pieChart = undefined;
    }
    if (this.barChart) {
      this.barChart.destroy();
      this.barChart = undefined;
    }
  }

  trackByDept(_: number, dept: string): string {
    return dept;
  }
}

