import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AlertService } from '../../services/alert';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  alertService = inject(AlertService);

  navItems = [
  { label: 'Transactions',   icon: '⚡', route: '/transactions' },
  { label: 'Asset Registry', icon: '🪙', route: '/assets' },
  { label: 'Alerts',         icon: '🔔', route: '/alerts', badge: true },
  { label: 'Audit Trail',    icon: '📋', route: '/audit' },
  { label: 'Reconciliation', icon: '⚖️', route: '/reconciliation' },
];
}