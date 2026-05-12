export type AlertSeverity = 'error' | 'warning' | 'success' | 'info';

export interface Alert {
  id: string;
  severity: AlertSeverity;
  title: string;
  detail: string;
  time: string;
  txHash?: string;
  resolved: boolean;
}