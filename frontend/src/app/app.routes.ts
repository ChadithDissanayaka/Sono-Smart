import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // ── Public ───────────────────────────────────────────────────────────
  {
    path: '',
    loadComponent: () => import('./layout/home-page/home-page').then((m) => m.HomePage),
    title: 'Home — SonoSmart',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/pages/login-page/login-page').then((m) => m.LoginPage),
    title: 'Login — SonoSmart',
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/pages/register-page/register-page').then((m) => m.RegisterPage),
    title: 'Register — SonoSmart',
  },

  // ── Authenticated (both roles — unchanged from original access rules) ──
  {
    path: 'qa',
    loadComponent: () => import('./features/qa/pages/qa-page/qa-page').then((m) => m.QaPage),
    canActivate: [authGuard],
    title: 'QA Session — SonoSmart',
  },
  {
    path: 'patients',
    loadComponent: () => import('./features/patients/pages/patients-page/patients-page').then((m) => m.PatientsPage),
    canActivate: [authGuard],
    title: 'Patients — SonoSmart',
  },
  {
    path: 'scans',
    loadComponent: () => import('./features/scans/pages/scans-page/scans-page').then((m) => m.ScansPage),
    canActivate: [authGuard],
    title: 'Scans — SonoSmart',
  },
  {
    path: 'reports',
    loadComponent: () => import('./features/reports/pages/reports-page/reports-page').then((m) => m.ReportsPage),
    canActivate: [authGuard],
    title: 'Reports — SonoSmart',
  },

  // ── Fallback ─────────────────────────────────────────────────────────
  {
    path: '**',
    loadComponent: () => import('./layout/not-found-page/not-found-page').then((m) => m.NotFoundPage),
    title: 'Not Found — SonoSmart',
  },
];
