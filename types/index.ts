export interface CartItem {
  title: string;
  desc: string;
  totalPrice: number;
  qty: number;
  _displayPrice?: number;
  _operation?: string;
  _couponCodes?: string;
  _beneficiary?: string;
  _network?: string;
  _phone?: string;
  _typeFull?: string;
  _value?: string;
  _net?: number;
}

export interface WalletAddressEntry {
  addr: string;
  note: string;
}

export type WalletAddresses = Record<string, Record<string, WalletAddressEntry>>;

export interface Review {
  name: string;
  text: string;
  stars: number;
}

export interface Tariffs {
  gaming: Record<number, number>;
  apps: Record<number, number>;
  robux: Record<number, number>;
}

export type PaymentMethod = 'MTN' | 'OM' | '';
export type CryptoOp = 'achat' | 'vente';
export type PaypalService = 'vente' | 'achat';
