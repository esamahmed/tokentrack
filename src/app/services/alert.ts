import { Injectable, signal, computed } from '@angular/core';
import { Alert, AlertSeverity } from '../models/alert';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  private _alerts = signal<Alert[]>(MOCK_ALERTS);

  readonly alerts = computed(() => this._alerts());

  readonly unreadCount = computed(() =>
    this._alerts().filter(a => !a.resolved && a.severity === 'error').length
  );

  resolve(id: string) {
    this._alerts.update(alerts =>
      alerts.map(a => a.id === id ? { ...a, resolved: true } : a)
    );
  }
}

const MOCK_ALERTS: Alert[] = [
  {
    id: 'ALT-001',
    severity: 'error',
    title: 'Settlement SLA breach — BNY Deposit Token',
    detail: 'Tx 0x7f3c...a12e pending 47 min. T+0 SLA window (30 min) exceeded. Off-chain ref: BNY-DEP-20260511-0042. Gas price spike at block 21,847,203 caused queue delay.',
    time: '09:14 AM',
    txHash: '0x7f3c2a...a12e',
    resolved: false
  },
  {
    id: 'ALT-002',
    severity: 'error',
    title: 'Failed transaction — GS Collateral Token redemption',
    detail: 'Tx 0x2b9d...f883 reverted at block 21,847,191. Revert reason: InsufficientAllowance. Counterparty: GS DAP custody wallet 0x4a7e...b3c2. Manual review required.',
    time: '08:57 AM',
    txHash: '0x2b9d1f...f883',
    resolved: false
  },
  {
    id: 'ALT-003',
    severity: 'warning',
    title: 'Reconciliation diff — BlackRock BUIDL',
    detail: 'Off-chain ledger shows 1,120,002,400 units. On-chain balance: 1,120,000,000. Delta: 2,400 tokens (~$2,400). Likely pending mint event not yet confirmed (2/12 blocks).',
    time: '08:31 AM',
    txHash: undefined,
    resolved: false
  },
  {
    id: 'ALT-004',
    severity: 'success',
    title: 'Resolved — Fidelity FMF subscription batch confirmed',
    detail: '12 subscription transactions from 09:00 batch all confirmed with 12+ blocks. Total: $14.2M. SLA met.',
    time: '09:08 AM',
    txHash: undefined,
    resolved: true
  }
];