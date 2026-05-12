import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Asset {
  name: string;
  type: string;
  standard: string;
  balance: number;
  balanceDisplay: string;
  tokens: number;
  reconciled: number;
  contract: string;
  custodian: string;
}

@Component({
  selector: 'app-assets',
  imports: [CommonModule],
  templateUrl: './assets.html',
  styleUrl: './assets.css'
})
export class Assets {

  assets: Asset[] = [
    {
      name: 'BlackRock BUIDL',
      type: 'US Treasury Fund',
      standard: 'ERC-1400',
      balance: 1120000000,
      balanceDisplay: '$1.12B',
      tokens: 1120000000,
      reconciled: 99.8,
      contract: '0x7d5e...3a1f',
      custodian: 'BNY Mellon'
    },
    {
      name: 'BNY Dreyfus MMF',
      type: 'Money Market Fund',
      standard: 'ERC-1400',
      balance: 842300000,
      balanceDisplay: '$842.3M',
      tokens: 842300000,
      reconciled: 100,
      contract: '0x2f8a...9c4d',
      custodian: 'BNY Mellon'
    },
    {
      name: 'Fidelity FMF Token',
      type: 'Money Market Fund',
      standard: 'ERC-20',
      balance: 488100000,
      balanceDisplay: '$488.1M',
      tokens: 488100000,
      reconciled: 99.6,
      contract: '0x4b3c...7e2a',
      custodian: 'BNY Mellon'
    },
    {
      name: 'GS Collateral Token',
      type: 'Repo Collateral',
      standard: 'ERC-1400',
      balance: 296700000,
      balanceDisplay: '$296.7M',
      tokens: 296700000,
      reconciled: 98.9,
      contract: '0x9d1e...5f3b',
      custodian: 'GS DAP'
    },
    {
      name: 'Federated Hermes MMF',
      type: 'Money Market Fund',
      standard: 'ERC-1400',
      balance: 94200000,
      balanceDisplay: '$94.2M',
      tokens: 94200000,
      reconciled: 100,
      contract: '0x1a7f...8b2c',
      custodian: 'BNY Mellon'
    },
    {
      name: 'BNY Deposit Token',
      type: 'Tokenized Deposit',
      standard: 'ERC-20',
      balance: 57400000,
      balanceDisplay: '$57.4M',
      tokens: 57400000,
      reconciled: 97.1,
      contract: '0x6c4d...2e9f',
      custodian: 'BNY Mellon'
    }
  ];

  get totalAUM(): string {
    const total = this.assets.reduce((sum, a) => sum + a.balance, 0);
    return '$' + (total / 1e9).toFixed(2) + 'B';
  }

  get fullyReconciled(): number {
    return this.assets.filter(a => a.reconciled === 100).length;
  }

  reconcileClass(pct: number): string {
    if (pct === 100) return 'text-emerald-600';
    if (pct >= 99)   return 'text-amber-600';
    return 'text-red-600';
  }

  progressClass(pct: number): string {
    if (pct === 100) return 'bg-emerald-400';
    if (pct >= 99)   return 'bg-amber-400';
    return 'bg-red-400';
  }

  standardClass(standard: string): string {
    return standard === 'ERC-1400'
      ? 'bg-tt-navy text-white'
      : 'bg-tt-goldfaint text-tt-navy border border-tt-gold';
  }
}