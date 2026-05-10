export function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
export function formatFCFA(amount: number): string {
  return amount.toLocaleString('fr-FR') + ' FCFA';
}
export function genTransactionId(): string {
  return 'CMD-' + Math.floor(100000 + Math.random() * 900000);
}
export function computeCouponNet(type: string, value: number): number {
  if (type === 'PCS') return Math.floor(value * 0.93 * 440);
  return Math.floor(value * 440);
}
export function calcUbaFee(amount: number): number {
  if (amount <= 0) return 0;
  if (amount <= 20000) return 1500;
  if (amount <= 50000) return 2000;
  if (amount <= 100000) return Math.round(amount * 0.05);
  if (amount <= 350000) return Math.round(amount * 0.04);
  return Math.round(amount * 0.03);
}
export function ussdCode(method: 'MTN' | 'OM', amount: number): string {
  if (method === 'MTN') return `*126*14*672416141*${amount}#`;
  return `#150*14*518554*692251299*${amount}#`;
}
