import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  actorType: 'system' | 'chain' | 'user' | 'reconciler';
  event: string;
  txHash: string;
  category: 'alert' | 'transaction' | 'reconciliation' | 'system';
}

@Component({
  selector: 'app-audit',
  imports: [CommonModule],
  templateUrl: './audit.html',
  styleUrl: './audit.css'
})
export class Audit {

  searchTerm = signal('');
  activeCategory = signal<string>('All');

  categories = ['All', 'Transaction', 'Alert', 'Reconciliation', 'System'];

  entries: AuditEntry[] = [
    {
      id: 'AUD-001',
      timestamp: '09:14:03',
      actor: 'Ops system',
      actorType: 'system',
      event: 'SLA breach alert raised — BNY-DEP-20260511-0042',
      txHash: '0x7f3c...a12e',
      category: 'alert'
    },
    {
      id: 'AUD-002',
      timestamp: '09:12:47',
      actor: 'Ethereum',
      actorType: 'chain',
      event: 'Transfer event emitted — BNY Deposit Token 57,400 units',
      txHash: '0x7f3c...a12e',
      category: 'transaction'
    },
    {
      id: 'AUD-003',
      timestamp: '09:08:14',
      actor: 'Ops system',
      actorType: 'system',
      event: 'Alert resolved — Fidelity FMF batch confirmed (12 tx)',
      txHash: 'batch-0091',
      category: 'alert'
    },
    {
      id: 'AUD-004',
      timestamp: '09:00:02',
      actor: 'LiquidityDirect',
      actorType: 'user',
      event: 'Subscription batch submitted — Fidelity FMF $14.2M (12 tx)',
      txHash: 'batch-0091',
      category: 'transaction'
    },
    {
      id: 'AUD-005',
      timestamp: '08:57:11',
      actor: 'Ethereum',
      actorType: 'chain',
      event: 'Tx reverted — GS Collateral InsufficientAllowance',
      txHash: '0x2b9d...f883',
      category: 'transaction'
    },
    {
      id: 'AUD-006',
      timestamp: '08:31:44',
      actor: 'Reconciler',
      actorType: 'reconciler',
      event: 'Diff detected — BlackRock BUIDL delta +2,400 tokens',
      txHash: 'pending',
      category: 'reconciliation'
    },
    {
      id: 'AUD-007',
      timestamp: '08:00:00',
      actor: 'System',
      actorType: 'system',
      event: 'Daily reconciliation job started — 6 asset classes',
      txHash: '—',
      category: 'system'
    },
    {
      id: 'AUD-008',
      timestamp: '07:45:12',
      actor: 'LiquidityDirect',
      actorType: 'user',
      event: 'BlackRock BUIDL subscription — $2.4M submitted',
      txHash: '0x4a7e...f3c1',
      category: 'transaction'
    },
    {
      id: 'AUD-009',
      timestamp: '07:30:00',
      actor: 'System',
      actorType: 'system',
      event: 'Node health check passed — Ethereum Mainnet block 21,847,180',
      txHash: '—',
      category: 'system'
    }
  ];

  filteredEntries = computed(() => {
    const search = this.searchTerm().toLowerCase();
    const category = this.activeCategory().toLowerCase();
    return this.entries.filter(e => {
      const matchesSearch = !search ||
        e.event.toLowerCase().includes(search) ||
        e.txHash.toLowerCase().includes(search) ||
        e.actor.toLowerCase().includes(search);
      const matchesCategory = category === 'all' ||
        e.category === category;
      return matchesSearch && matchesCategory;
    });
  });

  actorClass(type: AuditEntry['actorType']): string {
    const map = {
      system:     'bg-gray-100 text-gray-600',
      chain:      'bg-tt-navy text-white',
      user:       'bg-tt-goldfaint text-tt-navy border border-tt-gold',
      reconciler: 'bg-blue-100 text-blue-700'
    };
    return map[type];
  }

  categoryClass(category: AuditEntry['category']): string {
    const map = {
      alert:          'bg-red-100 text-red-700',
      transaction:    'bg-emerald-100 text-emerald-700',
      reconciliation: 'bg-amber-100 text-amber-700',
      system:         'bg-gray-100 text-gray-600'
    };
    return map[category];
  }

  setCategory(cat: string) {
    this.activeCategory.set(cat);
  }
}