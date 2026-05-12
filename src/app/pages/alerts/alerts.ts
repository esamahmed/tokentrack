import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertService } from '../../services/alert';
import { Alert, AlertSeverity } from '../../models/alert';

@Component({
  selector: 'app-alerts',
  imports: [CommonModule],
  templateUrl: './alerts.html',
  styleUrl: './alerts.css'
})
export class Alerts {
  alertService = inject(AlertService);

  severityConfig(severity: AlertSeverity) {
    const map = {
      error:   { bg: 'bg-red-50',     icon: '🔴', badge: 'bg-red-100 text-red-700',     border: 'border-l-red-400' },
      warning: { bg: 'bg-amber-50',   icon: '🟡', badge: 'bg-amber-100 text-amber-700', border: 'border-l-amber-400' },
      success: { bg: 'bg-emerald-50', icon: '🟢', badge: 'bg-emerald-100 text-emerald-700', border: 'border-l-emerald-400' },
      info:    { bg: 'bg-blue-50',    icon: '🔵', badge: 'bg-blue-100 text-blue-700',   border: 'border-l-blue-400' },
    };
    return map[severity];
  }
}