import Head from 'next/head';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import CartSection from '@/components/CartSection';
import { paypalRates, WHATSAPP_NUMBER } from '@/lib/constants';
import { genTransactionId } from '@/lib/utils';
import { trackGa } from '@/lib/ga';
import type { PaypalService } from '@/types';

export default function PaypalPage() {
  const { cart, addToCart, clearCart, paymentMethod } = useCart();
  const [service, setService] = useState<PaypalService>('vente');
  const [amount, setAmount] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [network, setNetwork] = useState('Orange Money');
  const [phone, setPhone] = useState('');

  const isVente = service === 'vente';
  const rate = paypalRates[service] || 500;
  const fcfa = amount ? Math.floor(parseFloat(amount) * rate) : 0;

  const handleAddToCart = () => {
    if (!amount || !name) { alert('Veuillez renseigner le montant et votre nom complet.'); return; }
    if (isVente && !phone) { alert('Veuillez renseigner votre numéro de téléphone Mobile Money.'); return; }
    if (!isVente && !email) { alert('Veuillez renseigner votre adresse email PayPal.'); return; }

    const serviceFull = isVente ? 'Retrait PayPal → FCFA' : 'Recharge PayPal ← FCFA';
    const desc = isVente
      ? `${fcfa.toLocaleString('fr-FR')} FCFA | ${network}: ${phone} (${name})`
      : `${fcfa.toLocaleString('fr-FR')} FCFA | ${email} (${name})`;

    addToCart({
      title: `PayPal: ${serviceFull} — ${amount}€`,
      desc,
      totalPrice: isVente ? 0 : fcfa,
      _displayPrice: fcfa,
      _operation: service,
      qty: 1,
    });
    setAmount(''); setEmail(''); setName(''); setPhone('');
  };

  const sendOrder = () => {
    if (!cart.length) { alert('Votre panier est vide.'); return; }
    const achatTotal = cart.filter(i => i._operation === 'achat').reduce((s, i) => s + i.totalPrice, 0);
    if (achatTotal > 0 && !paymentMethod) { alert('Veuillez choisir un mode de paiement pour vos opérations Recharge.'); return; }
    const id = genTransactionId();
    let details = '';
    cart.forEach((item, i) => {
      const label = item._operation === 'vente' ? '📤 Retrait' : '📥 Recharge';
      details += `*${label} ${i + 1} :*%0A- ${item.title}%0A- ${item.desc}%0A%0A`;
    });
    const payLine = achatTotal > 0 ? `*Total à payer : ${achatTotal.toLocaleString('fr-FR')} FCFA*%0AMéthode : ${paymentMethod}%0A%0A` : '';
    const msg = `Bonjour 👋%0AOpération(s) PayPal :%0A%0A*ID : ${id}*%0A%0A${details}${payLine}Capture d'écran ci-jointe ⬇️`;
    trackGa("purchase", {
      transaction_id: id,
      currency: "XAF",
      value: cart.reduce((sum, item) => sum + item.totalPrice, 0),
      items: cart.map((item) => ({ item_name: item.title, price: item.totalPrice, quantity: item.qty || 1 })),
    });
    clearCart();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  };

  return (
    <>
      <Head>
        <title>Chreol Empire | PayPal Europe</title>
        <meta name="description" content="Recharge, vente ou achat de solde PayPal Europe au Cameroun. Taux compétitifs." />
      </Head>

      <section className="hero" style={{ minHeight: '60vh' }}>
        <div className="hero-content">
          <h1>PayPal Europe</h1>
          <p>Rechargez ou vendez votre solde PayPal. Taux compétitifs, paiement Mobile Money.</p>
        </div>
        <div className="hero-image">
          <img src="/img/paypal_hero.png" alt="PayPal" style={{ width: '100%', maxWidth: 450, borderRadius: 15, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} />
        </div>
      </section>

      <section className="card-selection" id="commander">
        <h2>Opération PayPal</h2>
        <div className="form-container">

          <div className="form-group">
            <label>Type d&apos;opération</label>
            <select value={service} onChange={e => setService(e.target.value as PaypalService)}>
              <option value="vente">📤 Je veux vendre mon PayPal (Retrait)</option>
              <option value="achat">📥 Je veux recharger mon PayPal (Achat)</option>
            </select>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Montant (€)</label>
              <input type="number" placeholder="Ex: 20" min="0" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} />
            </div>
            <div className="form-group">
              <label id="paypalConvLabel">{isVente ? '💰 Vous recevrez (FCFA)' : '💳 Vous paierez (FCFA)'}</label>
              <div className="price-display" style={{ marginBottom: 0 }}>
                <div className="price-amount" style={{ fontSize: '1.2rem' }}>{fcfa > 0 ? fcfa.toLocaleString('fr-FR') + ' FCFA' : '0 FCFA'}</div>
              </div>
            </div>
          </div>
          {amount && parseFloat(amount) > 0 && (
            <small style={{ display: 'block', color: 'var(--text-muted)', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.78rem', marginBottom: 16 }}>
              {amount}€ × {rate} FCFA/€ = {fcfa.toLocaleString('fr-FR')} FCFA
            </small>
          )}

          {isVente && (
            <div style={{ background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.3)', borderRadius: 12, padding: '12px 16px', marginBottom: 16 }}>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: 1, color: '#25D366', fontFamily: "'JetBrains Mono', monospace", marginBottom: 4 }}>📧 Envoyez votre PayPal à</div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--gold)' }}>LARAMBAMBO@GMAIL.COM</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>Puis renseignez votre Mobile Money pour recevoir vos FCFA.</div>
            </div>
          )}

          {!isVente && (
            <div className="form-group">
              <label>Adresse email PayPal <span style={{ color: '#e74c3c' }}>*</span></label>
              <input type="email" placeholder="votre@paypal.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          )}

          <div className="form-group">
            <label>Nom &amp; Prénom <span style={{ color: '#e74c3c' }}>*</span></label>
            <input type="text" placeholder="Ex: Jean Dupont" value={name} onChange={e => setName(e.target.value)} />
          </div>

          {isVente && (
            <div className="form-grid">
              <div className="form-group">
                <label>Réseau Mobile Money</label>
                <select value={network} onChange={e => setNetwork(e.target.value)}>
                  <option value="Orange Money">🟠 Orange Money</option>
                  <option value="MTN Money">🟡 MTN Money</option>
                </select>
              </div>
              <div className="form-group">
                <label>Numéro de téléphone <span style={{ color: '#e74c3c' }}>*</span></label>
                <input type="tel" placeholder="Ex: 697 657 734" maxLength={9} value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
            </div>
          )}

          <button className="btn-wa" onClick={handleAddToCart} style={{ background: 'linear-gradient(45deg, var(--gold), var(--gold-dark))', color: 'var(--black)', marginTop: 10, marginBottom: 20 }}>
            <i className="fas fa-cart-plus"></i> Ajouter au panier
          </button>

          <CartSection
            onSendOrder={sendOrder}
            filterPayable={i => i._operation === 'achat'}
            totalLabel="Total à payer (Recharges PayPal)"
          />
        </div>
      </section>
    </>
  );
}
