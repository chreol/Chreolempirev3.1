import type { WalletAddresses, Tariffs, Review } from '@/types';

export const WHATSAPP_NUMBER = '237697657734';

export const paypalRates: Record<string, number> = { vente: 500, achat: 700 };
export const cryptoRates: Record<string, number> = { achat: 580, vente: 700 };

export const walletAddresses: WalletAddresses = {
  'USDT': {
    'TRC20 (Tron)':   { addr: 'TMiSeBpQQ7AeKzN34wvzC5uybXHFvcyfo6',                                note: 'Réseau : Tron (TRC20)' },
    'BEP20 (BSC)':    { addr: '0x7e0fE380958c8B6Eda7Df0d80b0829263256fE85',                         note: 'Réseau : BNB Smart Chain (BEP20)' },
    'Arbitrum (ARB)': { addr: '0x7e0fE380958c8B6Eda7Df0d80b0829263256fE85',                         note: 'Réseau : Arbitrum' },
    'SPL (Solana)':   { addr: 'Egme6fgZ1rQHcNfpDaNNsGh3LBe2aoou4FtuS8MCd71d',                      note: 'Réseau : Solana (SPL)' },
    'Aptos':          { addr: '0xb30a843b80c8B6Eda7Df0d80b0829263256fE85c8b370be02c977ae30eac1',    note: 'Réseau : Aptos' },
    'Celo':           { addr: '0x640a90a213560756ea03a1cae5741b0b47495caa',                         note: 'Réseau : Celo' },
    'Polkadot (DOT)': { addr: '14ipdSddWWmkN4pJdk56WFM6BT1Y1zmfiXvDVyxGqPnsKHXk',                  note: 'Réseau : Polkadot (DOT)' },
  },
  'Bitcoin (BTC)': {
    'Bitcoin (BTC)': { addr: 'bc1q7qzvsrlyn96x6mwfs48hzqrcxfpsqusacj356k', note: 'Réseau : Bitcoin mainnet' },
  },
  'Tron (TRX)': {
    'TRC20 (Tron)': { addr: 'TMiSeBpQQ7AeKzN34wvzC5uybXHFvcyfo6', note: 'Réseau : Tron (TRX)' },
  },
  'USDC': {
    'BEP20 (BSC)':  { addr: '0x7e0fE380958c8B6Eda7Df0d80b0829263256fE85',     note: 'Réseau : BNB Smart Chain (BEP20)' },
    'SPL (Solana)': { addr: 'Egme6fgZ1rQHcNfpDaNNsGh3LBe2aoou4FtuS8MCd71d', note: 'Réseau : Solana (SPL)' },
  },
  'Ethereum (ETH)': {
    'ERC20 (Ethereum)': { addr: '0x7e0fE380958c8B6Eda7Df0d80b0829263256fE85', note: 'Réseau : Ethereum (ERC20)' },
  },
  'Litecoin (LTC)': {
    'Litecoin (LTC)': { addr: 'ltc1q2tlsexsslwwswkh6yk2nsuy4eu8ancwn9x9lgh', note: 'Réseau : Litecoin' },
  },
  'Solana': {
    'Solana (SOL)': { addr: 'Egme6fgZ1rQHcNfpDaNNsGh3LBe2aoou4FtuS8MCd71d', note: 'Réseau : Solana' },
  },
  'Cardano (ADA)': {
    'Cardano (ADA)': { addr: 'addr1q9mxu5zlhu3mlymfk84zxujj9arrn38gcx67nxnfm5dv43kdr5xh7gfcp3ehfjm9zjs4gwjjm9n5ln3cg0fn0v4gwm0s7uch3z', note: 'Réseau : Cardano' },
  },
  'Binance USD (BUSD)': {
    'BEP20 (BSC)': { addr: '0x7e0fE380958c8B6Eda7Df0d80b0829263256fE85', note: 'Réseau : BNB Smart Chain (BEP20)' },
  },
};

export const tariffs: Tariffs = {
  gaming: { 10: 7500, 20: 14500, 30: 22000, 50: 35000, 100: 68500, 150: 102000, 200: 135000, 300: 204000, 500: 340000 },
  apps:   { 5: 4000, 10: 7500, 20: 14500, 25: 18000, 50: 35500, 100: 68500 },
  robux:  { 100: 2500, 200: 3500, 300: 4500, 400: 5500, 800: 10000, 1000: 13000, 2000: 23500 },
};

export const specificCards: Record<string, string[]> = {
  gaming: [
    'PlayStation (PSN) — Disponible sur commande',
    'Xbox — Disponible sur commande',
    'Nintendo — Disponible sur commande',
    'Roblox — Disponible sur commande',
    'Free Fire — Disponible sur commande',
    'Fortnite — Disponible sur commande',
    'PUBG — Disponible sur commande',
    'Steam Wallet — Disponible sur commande',
    'Amazon — Disponible sur commande',
    'Epic Games — Disponible sur commande',
    'Disney+ — Disponible sur commande',
    'Netflix — Disponible sur commande',
    'Spotify — Disponible sur commande',
    'Autre (préciser) — Disponible sur commande',
  ],
  apps: [
    'iTunes / Apple — Disponible sur commande',
    'Google Play — Disponible sur commande',
    'Microsoft Store — Disponible sur commande',
    'Amazon Appstore — Disponible sur commande',
    'Steam — Disponible sur commande',
    'Discord Nitro — Disponible sur commande',
    'Autre (préciser) — Disponible sur commande',
  ],
  robux: ['ROBUX — Disponible sur commande'],
};

export const reviews: Review[] = [
  { name: 'Marc D.',       text: "Service incroyable, j'ai reçu ma carte PSN en 5 minutes chrono sur WhatsApp !", stars: 5 },
  { name: 'Sophie T.',     text: 'Très fiable pour recharger ma carte UBA. Je recommande fortement.', stars: 5 },
  { name: 'Alain K.',      text: 'Échange de crypto super rapide, le taux était très bon par rapport aux autres.', stars: 5 },
  { name: 'Jeanne M.',     text: 'Enfin une solution pour acheter des cartes Roblox au Cameroun sans stress.', stars: 5 },
  { name: 'Paul E.',       text: "Support client très réactif, ils m'ont aidé à choisir la bonne carte iTunes.", stars: 4 },
  { name: 'Eric B.',       text: 'Mon solde PayPal a été rechargé instantanément. Bravo l\'équipe !', stars: 5 },
  { name: 'Celine N.',     text: "J'ai pu échanger mon coupon PCS facilement, merci Chreol Empire.", stars: 5 },
  { name: 'David L.',      text: "Fiabilité à 100%. Je paie toutes mes factures Canal+ chez eux maintenant.", stars: 5 },
  { name: 'Vanessa R.',    text: 'Les V-Bucks sont arrivés sur mon compte en quelques minutes.', stars: 5 },
  { name: 'Junior S.',     text: 'Carte Xbox reçue par mail très vite. Super service.', stars: 4 },
  { name: 'Amina F.',      text: 'Meilleur endroit pour les cartes cadeaux à Douala, rien à dire.', stars: 5 },
  { name: 'Franck O.',     text: "J'avais des doutes au début mais c'est 100% légit et rapide.", stars: 5 },
  { name: 'Lucie P.',      text: 'Je recommande pour les recharges UBA, c\'est vraiment rapide.', stars: 5 },
  { name: 'Fabrice M.',    text: 'Les gars sont pros, j\'achète mes cartes Free Fire ici tout le temps.', stars: 5 },
  { name: 'Christelle Y.', text: "C'est la 3ème fois que j'achète des cartes PSN, toujours parfait.", stars: 5 },
  { name: 'Serge T.',      text: "Top service, rapide et sécurisé pour l'achat de USDT.", stars: 5 },
  { name: 'Nadia C.',      text: 'Paiement Momo très pratique, on reçoit le code tout de suite.', stars: 5 },
  { name: 'Yves D.',       text: 'Le service client sur WhatsApp est top, réponse en quelques secondes.', stars: 4 },
  { name: 'Michelle K.',   text: "Je cherchais des cartes Nintendo, je les ai trouvées ici. Merci !", stars: 5 },
  { name: 'Hervé G.',      text: 'Super pour convertir mes coupons Transcash en FCFA, rapide !', stars: 5 },
  { name: 'Alice V.',      text: "Je suis au Gabon et j'achète via Momo sans souci. Super !", stars: 5 },
  { name: 'Patrick W.',    text: 'Rien à dire, le service est premium comme annoncé.', stars: 5 },
  { name: 'Diane B.',      text: "J'ai acheté une carte pour l'anniversaire de mon fils, il était ravi.", stars: 5 },
  { name: 'Christian L.',  text: 'Je fais mes échanges Bitcoin ici, c\'est très sécurisé.', stars: 5 },
  { name: 'Isabelle N.',   text: 'Service impeccable, on se sent vraiment en confiance.', stars: 5 },
];
