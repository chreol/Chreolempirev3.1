import Head from 'next/head';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import CartSection from '@/components/CartSection';
import { cryptoRates, walletAddresses, WHATSAPP_NUMBER } from '@/lib/constants';
import { genTransactionId } from '@/lib/utils';
import { trackGa } from '@/lib/ga';
import type { CryptoOp } from '@/types';

const COINS = Object.keys(walletAddresses);

export default function CryptoPage() {
  const { cart, addToCart, clearCart, paymentMethod } = useCart();
  const [op, setOp] = useState<CryptoOp>('achat');
  const [coin, setCoin] = useState('USDT');
  const [network, setNetwork] = useState('');
  const [usd, setUsd] = useState('');
  const [fcfa, setFcfa] = useState('');
  const [name, setName] = useState('');
  const [wallet, setWallet] = useState('');
  const [momoNet, setMomoNet] = useState('Orange Money');
  const [phone, setPhone] = useState('');
  const [copied, setCopied] = useState(false);

  const isAchat = op === 'achat';
  const rate = cryptoRates[op];
  const networks = walletAddresses[coin] ? Object.keys(walletAddresses[coin]) : [];
  const walletInfo = network && walletAddresses[coin]?.[network];

  useEffect(() => {
    const nets = walletAddresses[coin] ? Object.keys(walletAddresses[coin]) : [];
    if (nets.length === 1) setNetwork(nets[0]);
    else setNetwork('');
  }, [coin]);

  const handleUsdChange = (v: string) => {
    setUsd(v);
    const n = parseFloat(v);
    setFcfa(n > 0 ? String(Math.floor(n * rate)) : '');
  };
  const handleFcfaChange = (v: string) => {
    setFcfa(v);
    const n = parseFloat(v);
    setUsd(n > 0 ? (n / rate).toFixed(2) : '');
  };

  const copyAddr = () => {
    if (!walletInfo) return;
    navigator.clipboard?.writeText(walletInfo.addr).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const switchOp = (type: CryptoOp) => {
    setOp(type);
    setUsd(''); setFcfa('');
  };

  const handleAddToCart = () => {
    if (!usd || !fcfa) { alert('Veuillez renseigner le montant ($ ou FCFA).'); return; }
    if (!name) { alert('Veuillez renseigner votre nom complet.'); return; }
    if (isAchat && !network) { alert('Veuillez sélectionner le réseau de votre crypto.'); return; }
    if (!isAchat && !wallet) { alert('Veuillez renseigner votre adresse de wallet.'); return; }
    if (isAchat && !phone) { alert('Veuillez renseigner votre numéro Mobile Money.'); return; }

    const usdF = parseFloat(usd);
    const fcfaN = Math.floor(usdF * rate);
    const opLabel = isAchat ? 'Rachat' : 'Vente';
    const depositAddr = walletAddresses[coin]?.[network]?.addr || '';
    const desc = isAchat
      ? `${usdF}$ → ${fcfaN.toLocaleString('fr-FR')} FCFA | Réseau: ${network}${depositAddr ? ' | Adresse: ' + depositAddr : ''} | MoMo: ${momoNet} ${phone} (${name})`
      : `${usdF}$ (${fcfaN.toLocaleString('fr-FR')} FCFA) → Wallet: ${wallet} (${name})`;

    addToCart({
      title: `Crypto ${opLabel} — ${usdF}$ en ${coin}`,
      desc,
      totalPrice: isAchat ? 0 : fcfaN,
      _displayPrice: fcfaN,
      _operation: op,
      qty: 1,
    });
    setUsd(''); setFcfa(''); setName(''); setWallet(''); setPhone('');
  };

  const sendOrder = () => {
    if (!cart.length) { alert('Votre panier est vide.'); return; }
    const venteTotal = cart.filter(i => i._operation === 'vente').reduce((s, i) => s + i.totalPrice, 0);
    if (venteTotal > 0 && !paymentMethod) { alert('Veuillez choisir un mode de paiement pour vos achats de cryptos.'); return; }
    const id = genTransactionId();
    let details = '';
    cart.forEach((item, i) => {
      const label = item._operation === 'achat' ? '💰 Rachat' : '💳 Vente';
      details += `*${label} ${i + 1} :*%0A- ${item.title}%0A- ${item.desc}%0A%0A`;
    });
    const payLine = venteTotal > 0 ? `*Total à payer : ${venteTotal.toLocaleString('fr-FR')} FCFA*%0AMéthode : ${paymentMethod}%0A%0A` : '';
    const msg = `Bonjour 👋%0ADemande d'échange Crypto :%0A%0A*ID : ${id}*%0A%0A${details}${payLine}Capture d'écran ci-jointe ⬇️`;
    trackGa("purchase", {
      transaction_id: id,
      currency: "XAF",
      value: cart.reduce((sum, item) => sum + item.totalPrice, 0),
      items: cart.map((item) => ({ item_name: item.title, price: item.totalPrice, quantity: item.qty || 1 })),
    });
    clearCart();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  };

  const rateInfo = usd && parseFloat(usd) > 0
    ? isAchat
      ? `${usd}$ × ${rate} FCFA/$ = ${Math.floor(parseFloat(usd) * rate).toLocaleString('fr-FR')} FCFA`
      : `${parseFloat(fcfa).toLocaleString('fr-FR')} FCFA ÷ ${rate} = ${usd}$`
    : '';

  return (
    <>
      <Head>
        <title>Chreol Empire | Crypto &amp; Monnaies</title>
        <meta name="description" content="Achat et vente de Bitcoin, USDT, USDC et TRX en FCFA au Cameroun. Transactions rapides via Mobile Money MTN ou Orange." />
      </Head>

      <section className="hero" style={{ minHeight: '60vh' }}>
        <div className="hero-content">
          <h1>Crypto-monnaies &amp; Trading</h1>
          <p>Achetez et vendez vos Bitcoin, USDT, USDC, TRX en FCFA. Paiement Mobile Money, transfert instantané.</p>
          <a href="#commander" className="cta-button">Démarrer un échange <i className="fab fa-bitcoin"></i></a>
        </div>
        <div className="hero-image">
          <img src="/img/crypto_hero.png" alt="Crypto" style={{ width: '100%', maxWidth: 500, borderRadius: 15, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} />
        </div>
      </section>

      {/* Ticker */}
      <div className="crypto-ticker">
        <div className="ticker-track">
          {[
            { coin: '💰 RACHAT', op: 'achat', val: '1$ = 580 FCFA' },
            { coin: '💵 USDT', op: 'achat', val: '580 FCFA / USDT' },
            { coin: '🔵 USDC', op: 'achat', val: '580 FCFA / USDC' },
            { coin: '⚡ TRX', op: 'achat', val: '~151 FCFA / TRX' },
            { coin: '₿ BTC', op: 'achat', val: '~58 000 000 FCFA' },
            { coin: '💳 VENTE', op: 'vente', val: '1$ = 700 FCFA' },
            { coin: '💵 USDT', op: 'vente', val: '700 FCFA / USDT' },
            { coin: '🔵 USDC', op: 'vente', val: '700 FCFA / USDC' },
            { coin: '⚡ TRX', op: 'vente', val: '~182 FCFA / TRX' },
            { coin: '₿ BTC', op: 'vente', val: '~70 000 000 FCFA' },
          ].flatMap((t, i) => [
            <span key={`a${i}`} className="ticker-item"><span className="ticker-coin">{t.coin}</span><span className={`ticker-op ${t.op}`}>{t.op === 'achat' ? 'Rachat' : 'Vente'}</span><span className="ticker-val">{t.val}</span></span>,
            <span key={`b${i}`} className="ticker-item"><span className="ticker-coin">{t.coin}</span><span className={`ticker-op ${t.op}`}>{t.op === 'achat' ? 'Rachat' : 'Vente'}</span><span className="ticker-val">{t.val}</span></span>,
          ])}
        </div>
      </div>

      {/* Taux du jour */}
      <section style={{ padding: '40px 20px 10px', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.5rem', marginBottom: 6 }}>💱 Taux du Jour</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: 24, fontFamily: "'JetBrains Mono', monospace" }}>Mis à jour quotidiennement &nbsp;·&nbsp; Valeurs BTC/TRX approximatives selon marché</p>
        <div className="crypto-rates-grid">
          {[
            { emoji: '💵', name: 'USDT', achat: '580 FCFA', vente: '700 FCFA', min: 'Min: 5 000 FCFA', max: 'Max: 500 000 FCFA' },
            { emoji: '₿', name: 'Bitcoin BTC', achat: '~58 M FCFA', vente: '~70 M FCFA', min: 'Min: 10 000 FCFA', max: 'Taux marché' },
            { emoji: '⚡', name: 'Tron TRX', achat: '~151 FCFA', vente: '~182 FCFA', min: 'Min: 2 000 FCFA', max: 'Taux marché' },
            { emoji: '🔵', name: 'USDC', achat: '580 FCFA', vente: '700 FCFA', min: 'Min: 5 000 FCFA', max: 'Max: 500 000 FCFA' },
          ].map(c => (
            <div key={c.name} className="crypto-rate-card">
              <div className="coin-emoji">{c.emoji}</div>
              <div className="coin-name">{c.name}</div>
              <div className="rate-row"><span className="rate-label">💰 Rachat</span><span className="rate-val-achat">{c.achat}</span></div>
              <hr className="rate-divider" />
              <div className="rate-row"><span className="rate-label">💳 Vente</span><span className="rate-val-vente">{c.vente}</span></div>
              <div className="rate-limits">{c.min}<br />{c.max}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Simulateur */}
      <section className="card-selection" id="commander">
        <h2>Simulateur d&apos;Échange</h2>
        <div className="form-container">

          <div className="exchange-op-tabs">
            <button className={`op-tab${isAchat ? ' active' : ''}`} onClick={() => switchOp('achat')}>📤 Je vends mes Cryptos / Dollars</button>
            <button className={`op-tab${!isAchat ? ' active' : ''}`} onClick={() => switchOp('vente')}>📥 J&apos;achète des Cryptos / Dollars</button>
          </div>

          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 8 }}>
              {isAchat ? '💰 Nous Rachetons vos Dollars / Crypto' : '💳 Achetez vos Cryptos au Meilleur Taux'}
            </div>
            <span style={{
              display: 'inline-block',
              background: isAchat ? 'rgba(37,211,102,0.12)' : 'rgba(212,175,55,0.1)',
              border: `1px solid ${isAchat ? 'rgba(37,211,102,0.35)' : 'rgba(212,175,55,0.3)'}`,
              color: isAchat ? '#25D366' : 'var(--gold)',
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: '0.95rem',
              padding: '5px 16px',
              borderRadius: 20,
            }}>
              1$ = {rate} FCFA
            </span>
          </div>

          {/* Coin selector */}
          <div className="form-group">
            <label>Crypto-monnaie</label>
            <select value={coin} onChange={e => setCoin(e.target.value)}>
              {COINS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Deposit group (achat) */}
          {isAchat && (
            <div id="cryptoDepositGroup">
              <div className="form-group">
                <label>Réseau de transfert <span style={{ color: '#e74c3c' }}>*</span></label>
                <select value={network} onChange={e => setNetwork(e.target.value)}>
                  <option value="">— Sélectionnez le réseau —</option>
                  {networks.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              {walletInfo && (
                <div style={{ background: 'rgba(37,211,102,0.06)', border: '1px solid rgba(37,211,102,0.3)', borderRadius: 12, padding: '14px 18px', marginBottom: 16 }}>
                  <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 1, color: '#25D366', fontFamily: "'JetBrains Mono', monospace", marginBottom: 8 }}>📩 Envoyez vos cryptos à cette adresse</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                    <code style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 6, padding: '6px 10px', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.78rem', color: 'var(--text)', wordBreak: 'break-all', flex: 1 }}>
                      {walletInfo.addr}
                    </code>
                    <button onClick={copyAddr} style={{ background: 'rgba(37,211,102,0.15)', border: '1px solid rgba(37,211,102,0.4)', color: '#25D366', borderRadius: 8, padding: '6px 12px', fontSize: '0.8rem', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                      {copied ? '✓ Copié !' : 'Copier'}
                    </button>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: "'JetBrains Mono', monospace" }}>{walletInfo.note}</div>
                  <div style={{ marginTop: 8, fontSize: '0.72rem', color: '#e74c3c' }}>⚠️ Envoyez uniquement sur ce réseau. Tout envoi sur le mauvais réseau entraîne une perte définitive.</div>
                </div>
              )}
            </div>
          )}

          {/* Bidirectional calculator */}
          <div className="form-grid">
            <div className="form-group">
              <label>Montant en $ (USD)</label>
              <input type="number" placeholder="Ex: 20" min="0" step="0.01" value={usd} onChange={e => handleUsdChange(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Équivalent FCFA</label>
              <input type="number" placeholder="Ex: 11 600" min="0" value={fcfa} onChange={e => handleFcfaChange(e.target.value)} />
            </div>
          </div>
          {rateInfo && <small style={{ display: 'block', color: 'var(--text-muted)', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.78rem', marginTop: -10, marginBottom: 16 }}>{rateInfo}</small>}

          {/* Wallet (vente) */}
          {!isAchat && (
            <div>
              <div style={{ background: 'rgba(212,175,55,0.07)', border: '1px solid rgba(212,175,55,0.25)', borderRadius: 12, padding: '14px 18px', marginBottom: 16 }}>
                <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 1, color: 'var(--gold)', fontFamily: "'JetBrains Mono', monospace", marginBottom: 5 }}>📥 Où recevoir votre crypto ?</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Renseignez votre adresse de wallet ci-dessous. Vérifiez le réseau choisi avant de valider.</div>
              </div>
              <div className="form-group">
                <label>Adresse de wallet <span style={{ color: '#e74c3c' }}>*</span></label>
                <input type="text" placeholder="Ex: TRCxxx… / bc1q… / 0x…" value={wallet} onChange={e => setWallet(e.target.value)} />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Nom &amp; Prénom</label>
            <input type="text" placeholder="Ex: Jean Dupont" value={name} onChange={e => setName(e.target.value)} />
          </div>

          {/* MoMo (achat) */}
          {isAchat && (
            <div className="form-grid">
              <div className="form-group">
                <label>Réseau Mobile Money</label>
                <select value={momoNet} onChange={e => setMomoNet(e.target.value)}>
                  <option value="Orange Money">🟠 Orange Money</option>
                  <option value="MTN Money">🟡 MTN Money</option>
                </select>
              </div>
              <div className="form-group">
                <label>Numéro de téléphone</label>
                <input type="tel" placeholder="Ex: 697 657 734" maxLength={9} value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
            </div>
          )}

          <button className="btn-wa" onClick={handleAddToCart} style={{ background: 'linear-gradient(45deg, var(--gold), var(--gold-dark))', color: 'var(--black)', marginTop: 10, marginBottom: 20 }}>
            <i className="fas fa-cart-plus"></i> Ajouter au panier
          </button>

          <CartSection
            onSendOrder={sendOrder}
            filterPayable={i => i._operation === 'vente'}
            totalLabel="Total à payer (Achats de cryptos)"
          />
        </div>
      </section>
    </>
  );
}
