import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ReconciliationEntry {
  id: string;
  asset: string;
  standard: string;
  offChain: number;
  onChain: number;
  custodian: string;
  lastChecked: string;
  status: 'matched' | 'pending' | 'review';
}

@Component({
  selector: 'app-reconciliation',
  imports: [CommonModule],
  templateUrl: './reconciliation.html',
  styleUrl: './reconciliation.css'
})
export class Reconciliation {

  activeFilter = signal<string>('All');
  filters = ['All', 'Matched', 'Pending', 'Review'];

  entries: ReconciliationEntry[] = [
    {
      id: 'REC-001',
      asset: 'BNY Dreyfus MMF',
      standard: 'ERC-1400',
      offChain: 842300000,
      onChain:  842300000,
      custodian: 'BNY Mellon',
      lastChecked: '09:14 AM',
      status: 'matched'
    },
    {
      id: 'REC-002',
      asset: 'BlackRock BUIDL',
      standard: 'ERC-1400',
      offChain: 1120002400,
      onChain:  1120000000,
      custodian: 'BNY Mellon',
      lastChecked: '09:14 AM',
      status: 'pending'
    },
    {
      id: 'REC-003',
      asset: 'Fidelity FMF Token',
      standard: 'ERC-20',
      offChain: 488100000,
      onChain:  488100000,
      custodian: 'BNY Mellon',
      lastChecked: '09:14 AM',
      status: 'matched'
    },
    {
      id: 'REC-004',
      asset: 'GS Collateral Token',
      standard: 'ERC-1400',
      offChain: 296700000,
      onChain:  296693200,
      custodian: 'GS DAP',
      lastChecked: '09:14 AM',
      status: 'review'
    },
    {
      id: 'REC-005',
      asset: 'Federated Hermes MMF',
      standard: 'ERC-1400',
      offChain: 94200000,
      onChain:  94200000,
      custodian: 'BNY Mellon',
      lastChecked: '09:14 AM',
      status: 'matched'
    },
    {
      id: 'REC-006',
      asset: 'BNY Deposit Token',
      standard: 'ERC-20',
      offChain: 57400000,
      onChain:  57400000,
      custodian: 'BNY Mellon',
      lastChecked: '09:14 AM',
      status: 'matched'
    }
  ];

  filteredEntries = computed(() => {
    const filter = this.activeFilter().toLowerCase();
    if (filter === 'all') return this.entries;
    return this.entries.filter(e => e.status === filter);
  });

  get totalOffChain(): number {
    return this.entries.reduce((s, e) => s + e.offChain, 0);
  }

  get totalOnChain(): number {
    return this.entries.reduce((s, e) => s + e.onChain, 0);
  }

  get totalDelta(): number {
    return this.totalOffChain - this.totalOnChain;
  }

  get matchedCount(): number {
    return this.entries.filter(e => e.status === 'matched').length;
  }

  get openDiffs(): number {
    return this.entries.filter(e => e.status !== 'matched').length;
  }

  delta(entry: ReconciliationEntry): number {
    return entry.offChain - entry.onChain;
  }

  statusConfig(status: ReconciliationEntry['status']) {
    const map = {
      matched: {
        badge:  'bg-emerald-100 text-emerald-700',
        row:    '',
        label:  'Matched'
      },
      pending: {
        badge:  'bg-amber-100 text-amber-700',
        row:    'bg-amber-50',
        label:  'Pending mint'
      },
      review: {
        badge:  'bg-red-100 text-red-700',
        row:    'bg-red-50',
        label:  'Review needed'
      }
    };
    return map[status];
  }

  setFilter(f: string) {
    this.activeFilter.set(f);
  }

  formatTokens(n: number): string {
    return n.toLocaleString();
  }

  formatDelta(n: number): string {
    if (n === 0) return '—';
    return (n > 0 ? '+' : '') + n.toLocaleString();
  }

  deltaClass(n: number): string {
    if (n === 0) return 'text-gray-400';
    if (n > 0)   return 'text-amber-600 font-medium';
    return 'text-red-600 font-medium';
  }
}