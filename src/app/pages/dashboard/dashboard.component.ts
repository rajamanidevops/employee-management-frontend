import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { Chart, registerables } from 'chart.js';
import { Subscription } from 'rxjs';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent
  implements OnInit, AfterViewInit, OnDestroy {

  private apiUrl = 'http://localhost:8081/api/dashboard';
  private sub?: Subscription;

  role: 'ADMIN' | 'USER' = 'ADMIN';

  // ================= KPI VALUES =================
  totalEmployees = 0;
  activeEmployees = 0;
  inactiveEmployees = 0;
  newEmployeesThisMonth = 0;
  avgProfileCompletion = 0;
  totalDepartments = 0;

  // ================= FLAGS =================
  private viewReady = false;
  private dataReady = false;

  // ================= CHART DATA =================
  private departmentData: Record<string, number> = {};

  // ================= CHARTS =================
  private deptChart?: Chart;
  private statusChart?: Chart;

  // ================= CANVAS =================
  @ViewChild('deptCanvas') deptCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('statusCanvas') statusCanvas!: ElementRef<HTMLCanvasElement>;

  constructor(
  private http: HttpClient,
  private router: Router
) {}

  // ✅ ALWAYS LOAD ON INIT
ngOnInit(): void {
  this.resetState();
  this.loadDashboard();

  this.router.events
    .pipe(filter(event => event instanceof NavigationEnd))
    .subscribe(() => {
      this.resetState();
      this.loadDashboard();
    });
}
  // ✅ VIEW READY
  ngAfterViewInit(): void {
    this.viewReady = true;
    this.tryInitCharts();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.destroyCharts();
  }

  // ================= RESET =================
  private resetState(): void {
    this.dataReady = false;
    this.departmentData = {};
    this.destroyCharts();
  }

  private destroyCharts(): void {
    this.deptChart?.destroy();
    this.statusChart?.destroy();
    this.deptChart = undefined;
    this.statusChart = undefined;
  }

  // ================= API =================
private loadDashboard(): void {
  this.sub = this.http.get<any>(this.apiUrl).subscribe({
    next: (data) => {
      console.log('DASHBOARD DATA:', data); // 👈 ADD THIS

      this.totalEmployees = data.totalEmployees ?? 0;
      this.activeEmployees = data.activeEmployees ?? 0;
      this.inactiveEmployees = data.inactiveEmployees ?? 0;
      this.newEmployeesThisMonth = data.newEmployeesThisMonth ?? 0;
      this.avgProfileCompletion = data.avgProfileCompletion ?? 0;
      this.totalDepartments = data.totalDepartments ?? 0;

      this.departmentData = {};
      Object.entries(data.employeesByDepartment || {}).forEach(
        ([k, v]: any) => this.departmentData[k] = v
      );

      this.dataReady = true;
      this.tryInitCharts();
    },
    error: (err) => console.error('DASHBOARD ERROR:', err)
  });
}
  // ================= SAFE CHART INIT =================
  private tryInitCharts(): void {
    if (!this.viewReady || !this.dataReady) return;

    // delay ensures DOM is stable (NO DOUBLE CLICK)
    setTimeout(() => {
      this.loadDepartmentChart();
      this.loadStatusChart();
    }, 0);
  }

  // ================= BAR CHART =================
  private loadDepartmentChart(): void {
    if (!this.deptCanvas) return;

    this.deptChart?.destroy();

    const labels = Object.keys(this.departmentData);
    const values = Object.values(this.departmentData);

    this.deptChart = new Chart(this.deptCanvas.nativeElement, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Employees',
          data: values,
          backgroundColor: '#2563eb',
          borderColor: '#1e293b',
          borderWidth: 2,
          borderRadius: 8,
          maxBarThickness: 40
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true }
        }
      }
    });
  }

  // ================= DOUGHNUT CHART =================
  private loadStatusChart(): void {
    if (!this.statusCanvas) return;

    this.statusChart?.destroy();

    this.statusChart = new Chart(this.statusCanvas.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Active', 'Inactive'],
        datasets: [{
          data: [this.activeEmployees, this.inactiveEmployees],
          backgroundColor: ['#22c55e', '#ef4444'],
          borderColor: '#1e293b',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }
}