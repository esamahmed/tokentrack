export type TxStatus = 'confirmed' | 'pending' | 'failed' | 'processing';

export interface Transaction {
  hash: string;
  type: string;
  asset: string;
  amount: string;
  amountRaw: number;
  confirmations: number;
  maxConfirmations: number;
  gas: number;
  status: TxStatus;
  age: string;
  from: string;
  to: string;
  block: string;
  sla: string;
  offChainRef: string;
  events: TxEvent[];
}

export interface TxEvent {
  name: string;
  contract: string;
  params: string;
}