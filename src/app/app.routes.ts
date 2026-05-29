/*import { Routes } from '@angular/router';
import { AuthPageComponent } from './auth/auth-page/auth-page.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { ConfigurationComponent } from './configuration/configuration.component';
import { EmployeeComponent } from './employee/employee.component';
import { DepartmentComponent } from './department/department.component';
import { AuthGuard } from './guards/auth.guard';
import { ProfileResolver } from './pages/profile/profile.resolver';
export const routes: Routes = [
  { path: 'auth', component: AuthPageComponent },

  { path: 'app',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
  path: 'dashboard',
  loadComponent: () =>
    import('./pages/dashboard/dashboard.component')
      .then(m => m.DashboardComponent),
  runGuardsAndResolvers: 'always' // ✅ IMPORTANT
},
      {
  path: 'profile',
  loadComponent: () =>
    import('./pages/profile/profile.component')
      .then(m => m.ProfileComponent),
  resolve: {
    profileData: ProfileResolver
  }
},

  {
    path: 'chatbot',
    loadComponent: () =>
      import('./chatbot/chatbot.component')
        .then(m => m.ChatbotComponent)
  },
      { path: 'configuration',
        component: ConfigurationComponent,
        children: [
          { path: 'employee', component: EmployeeComponent },
          { path: 'department', component: DepartmentComponent },
          { path: '', redirectTo: 'employee', pathMatch: 'full' }
        ]
      },
      { path: '', pathMatch: 'full', redirectTo: 'profile' }
    ]
  },

  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  { path: '**', redirectTo: 'auth' }
];*/

import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { ConfigurationComponent } from './configuration/configuration.component';
import { EmployeeComponent } from './employee/employee.component';
import { DepartmentComponent } from './department/department.component';
import { ManagerGuard } from './guards/manager.guard';
export const routes: Routes = [

  // 🔐 MAIN APP (WITH SIDEBAR + TOPBAR)
  {
    path: 'app',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [

      // 🛡️ ADMIN DASHBOARD
      {
        path: 'dashboard',
        canActivate: [AuthGuard],
        data: { role: 'ADMIN' },
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component')
            .then(m => m.DashboardComponent)
      },

      // 👤 PROFILE (ADMIN + USER)
      {
        path: 'profile',
        loadComponent: () =>
          import('./pages/profile/profile.component')
            .then(m => m.ProfileComponent)
      },

      // 🤖 CHATBOT
      {
        path: 'chatbot',
        loadComponent: () =>
          import('./chatbot/chatbot.component')
            .then(m => m.ChatbotComponent)
      },

      // ⚙️ CONFIGURATION (ADMIN ONLY)
      {
        path: 'configuration',
        component: ConfigurationComponent,
        canActivate: [AuthGuard],
        data: { role: 'ADMIN' },
        children: [
          { path: 'employee', component: EmployeeComponent },
          { path: 'department', component: DepartmentComponent },
          { path: '', redirectTo: 'employee', pathMatch: 'full' }
        ]
      },

    // 🛡️ ADMIN ATTENDANCE
{
  path: 'attendance',
  canActivate: [AuthGuard],
  data: { role: 'ADMIN' },
  loadComponent: () =>
    import('./attendance/admin-attendance.component')
      .then(m => m.AdminAttendanceComponent)
},

// 👤 USER ATTENDANCE
{
  path: 'my-attendance',
  canActivate: [AuthGuard],
  data: { role: 'USER' },
  loadComponent: () =>
    import('./attendance/attendance.component')
      .then(m => m.AttendanceComponent)
},


{
  path: 'manager/approvals',
  canActivate: [AuthGuard, ManagerGuard],
  data: { role: 'USER' },
  loadComponent: () =>
    import('./manager/manager-approval/manager-approval.component')
      .then(m => m.ManagerApprovalComponent)
},

{
  path: 'manager/attendance',
  canActivate: [AuthGuard],
  data: { role: 'USER' },
  loadComponent: () =>
    import('./manager/manager-attendance/manager-attendance.component')
      .then(m => m.ManagerAttendanceComponent)
},

      // 📌 DEFAULT INSIDE APP
      { path: '', redirectTo: 'profile', pathMatch: 'full' }
    ]
  },

  // 🚫 FALLBACK
  { path: '**', redirectTo: 'app' }
];