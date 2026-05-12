import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'transactions',
    pathMatch: 'full'
  },
  {
    path: 'transactions',
    title: 'Transactions — TokenTrack',
    loadComponent: () =>
      import('./pages/transactions/transactions')
      .then(m => m.Transactions)
  },
  {
    path: 'assets',
    title: 'Asset Registry — TokenTrack',
    loadComponent: () =>
      import('./pages/assets/assets')
      .then(m => m.Assets)
  },
  {
    path: 'alerts',
    title: 'Alerts — TokenTrack',
    loadComponent: () =>
      import('./pages/alerts/alerts')
      .then(m => m.Alerts)
  },
  {
    path: 'audit',
    title: 'Audit Trail — TokenTrack',
    loadComponent: () =>
      import('./pages/audit/audit')
      .then(m => m.Audit)
  },
  {
    path: 'reconciliation',
    title: 'Reconciliation — TokenTrack',
    loadComponent: () =>
      import('./pages/reconciliation/reconciliation')
      .then(m => m.Reconciliation)
  },
  {
    path: '**',
    redirectTo: 'transactions'
  }
];