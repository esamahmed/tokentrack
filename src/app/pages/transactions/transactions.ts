import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { TransactionService } from '../../services/transaction';
import { Transaction, TxStatus } from '../../models/transaction';


@Component({
  selector: 'app-transactions',
  imports: [CommonModule, TitleCasePipe],
  templateUrl: './transactions.html',
  styleUrl: './transactions.css'
})
export class Transactions {
  txService = inject(TransactionService);

  // Signal for selected transaction
  selectedTx = signal<Transaction | null>(null);

  // Signal for active tab in detail panel
  activeTab = signal<'overview' | 'confirmations' | 'events'>('overview');

  // Signal for active filter
  activeFilter = signal<string>('All');

  readonly tabs = ['overview', 'confirmations', 'events'] as const;

  filters = ['All', 'MMF', 'Collateral', 'Deposit'];

  // Computed — filters transactions reactively
  filteredTxs = computed(() => {
    const filter = this.activeFilter();
    const txs = this.txService.transactions();
    if (filter === 'All') return txs;
    return txs.filter(t =>
      t.type.toLowerCase().includes(filter.toLowerCase()) ||
      t.asset.toLowerCase().includes(filter.toLowerCase())
    );
  });

  selectTx(tx: Transaction) {
    this.selectedTx.set(tx);
    this.activeTab.set('overview');
  }

  setFilter(filter: string) {
    this.activeFilter.set(filter);
  }

  setTab(tab: 'overview' | 'confirmations' | 'events') {
    this.activeTab.set(tab);
  }

  closeTx() {
    this.selectedTx.set(null);
  }

  statusClass(status: TxStatus): string {
    const map: Record<TxStatus, string> = {
      confirmed:  'bg-emerald-100 text-emerald-700',
      pending:    'bg-amber-100 text-amber-700',
      failed:     'bg-red-100 text-red-700',
      processing: 'bg-blue-100 text-blue-700'
    };
    return map[status];
  }

  confBlocks(confs: number, max: number): boolean[] {
    return Array.from({ length: max }, (_, i) => i < confs);
  }
}