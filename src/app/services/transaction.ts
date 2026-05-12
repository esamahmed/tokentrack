import { Injectable, signal, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { Transaction, TxStatus } from '../models/transaction';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  private _transactions = signal<Transaction[]>(MOCK_TRANSACTIONS);
  private _selectedId = signal<string | null>(null);

  readonly transactions = computed(() => this._transactions());

  readonly selected = computed(() =>
    this._transactions().find(t => t.hash === this._selectedId()) ?? null
  );

  readonly stats = computed(() => {
    const txs = this._transactions();
    return {
      total: txs.length,
      pending:  txs.filter(t => t.status === 'pending').length,
      failed:   txs.filter(t => t.status === 'failed').length,
      avgGas:   Math.round(
        txs.reduce((a, t) => a + t.gas, 0) / txs.length * 10
      ) / 10
    };
  });

  // ── Live ticker ──────────────────────────────────────────────
  // RxJS interval fires every 3 seconds
  // takeUntilDestroyed() auto-cancels when service is destroyed
  // No ngOnDestroy needed — Angular 21 handles cleanup automatically
  private ticker$ = interval(3000).pipe(
    takeUntilDestroyed()
  );

  constructor() {
    this.ticker$.subscribe(() => this.tick());
  }

  private tick() {
  this._transactions.update(txs =>
    txs.map(tx => {
      // Failed transactions never change
      if (tx.status === 'failed') return tx;

      // Confirmed and fully confirmed — reset to keep demo alive
      if (tx.status === 'confirmed' && tx.confirmations >= tx.maxConfirmations) {
        // Only reset transactions that weren't originally confirmed
        if (tx.offChainRef.includes('DEP') || tx.offChainRef.includes('FH')) {
          return {
            ...tx,
            confirmations: 0,
            status: 'processing' as TxStatus
          };
        }
        return tx;
      }

      // Advance pending or processing
      if (tx.status !== 'pending' && tx.status !== 'processing') return tx;

      const nextConfs = tx.confirmations + 1;
      const confirmed = nextConfs >= tx.maxConfirmations;

      return {
        ...tx,
        confirmations: Math.min(nextConfs, tx.maxConfirmations),
        status: confirmed ? 'confirmed' as TxStatus : tx.status
      };
    })
  );
}
  // ─────────────────────────────────────────────────────────────

  select(hash: string | null) {
    this._selectedId.set(hash);
  }

  updateStatus(hash: string, status: TxStatus, confirmations: number) {
    this._transactions.update(txs =>
      txs.map(t => t.hash === hash ? { ...t, status, confirmations } : t)
    );
  }
}

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    hash: '0x4a7e2b...f3c1',
    type: 'MMF subscription',
    asset: 'BlackRock BUIDL',
    amount: '$2,400,000',
    amountRaw: 2400000,
    confirmations: 12,
    maxConfirmations: 12,
    gas: 16.2,
    status: 'confirmed',
    age: '4 min',
    from: '0x8f2a...3b1c',
    to: '0x1d9e...4a7f',
    block: '21,847,198',
    sla: 'T+0 met',
    offChainRef: 'BLK-SUB-20260511-0088',
    events: [
      { name: 'Transfer', contract: '0x1234...abcd', params: 'from: 0x8f2a, to: 0x1d9e, value: 2400000e18' },
      { name: 'Approval', contract: '0x1234...abcd', params: 'owner: 0x8f2a, spender: 0x1d9e, value: 0' }
    ]
  },
  {
    hash: '0x7f3c2a...a12e',
    type: 'Deposit transfer',
    asset: 'BNY Deposit Token',
    amount: '$57,400',
    amountRaw: 57400,
    confirmations: 2,
    maxConfirmations: 12,
    gas: 22.8,
    status: 'pending',
    age: '47 min',
    from: '0x2c3d...9e1f',
    to: '0x5b7a...2c4d',
    block: '21,847,203',
    sla: 'SLA BREACH',
    offChainRef: 'BNY-DEP-20260511-0042',
    events: [
      { name: 'Transfer', contract: '0x5678...ef01', params: 'from: 0x2c3d, to: 0x5b7a, value: 57400e18' }
    ]
  },
  {
    hash: '0x2b9d1f...f883',
    type: 'Collateral redemption',
    asset: 'GS Collateral Token',
    amount: '$6,800',
    amountRaw: 6800,
    confirmations: 0,
    maxConfirmations: 12,
    gas: 19.1,
    status: 'failed',
    age: '57 min',
    from: '0x4a7e...b3c2',
    to: '0x9c1d...7e2f',
    block: '21,847,191',
    sla: 'Failed',
    offChainRef: 'GS-COL-20260511-0031',
    events: [
      { name: 'Revert', contract: '0x9abc...2345', params: 'reason: InsufficientAllowance' }
    ]
  },
  {
    hash: '0x9c1d3e...b7f2',
    type: 'MMF redemption',
    asset: 'Fidelity FMF Token',
    amount: '$880,000',
    amountRaw: 880000,
    confirmations: 12,
    maxConfirmations: 12,
    gas: 14.7,
    status: 'confirmed',
    age: '12 min',
    from: '0x3e5f...1a2b',
    to: '0x7c9d...5e3f',
    block: '21,847,195',
    sla: 'T+0 met',
    offChainRef: 'FID-RED-20260511-0071',
    events: [
      { name: 'Transfer', contract: '0xdef0...6789', params: 'from: 0x3e5f, to: 0x7c9d, value: 880000e18' },
      { name: 'Redeem',   contract: '0xdef0...6789', params: 'amount: 880000, nav: 1.000' }
    ]
  },
  {
    hash: '0x3e5f4c...2d8a',
    type: 'MMF subscription',
    asset: 'Fed Hermes MMF',
    amount: '$150,000',
    amountRaw: 150000,
    confirmations: 2,
    maxConfirmations: 12,
    gas: 17.3,
    status: 'processing',
    age: '8 min',
    from: '0x6b8c...4f2e',
    to: '0x2a4b...8d1e',
    block: '21,847,200',
    sla: 'T+0 in progress',
    offChainRef: 'FH-SUB-20260511-0055',
    events: [
      { name: 'Transfer', contract: '0x2345...abcd', params: 'from: 0x6b8c, to: 0x2a4b, value: 150000e18' }
    ]
  },
  {
    hash: '0x6b8c5d...e4f1',
    type: 'MMF subscription',
    asset: 'BNY Dreyfus MMF',
    amount: '$3,200,000',
    amountRaw: 3200000,
    confirmations: 12,
    maxConfirmations: 12,
    gas: 15.9,
    status: 'confirmed',
    age: '19 min',
    from: '0x1b3c...7d2e',
    to: '0x4f6a...9c3b',
    block: '21,847,192',
    sla: 'T+0 met',
    offChainRef: 'BNY-DRE-20260511-0067',
    events: [
      { name: 'Transfer', contract: '0x3456...bcde', params: 'from: 0x1b3c, to: 0x4f6a, value: 3200000e18' },
      { name: 'Mint',     contract: '0x3456...bcde', params: 'to: 0x4f6a, amount: 3200000' }
    ]
  }
];