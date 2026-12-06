import Head from 'next/head';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import CartSection from '@/components/CartSection';
import { tariffs, specificCards, WHATSAPP_NUMBER } from '@/lib/constants';
import { genTransactionId } from '@/lib/utils';
import { trackGa } from '@/lib/ga';

export default function CartesPage() {
  const { cart, addToCart, clearCart, paymentMethod } = useCart();
  const [type, setType] = useState('');
  const [exactCard, setExactCard] = useState('');
  const [currency, setCurrency] = useState('');
  const [valChoice, setValChoice] = useState('');
  const [qty, setQty] = useState(1);

  const getVals = () => {
    if (!type) return [];
    return Object.keys(tariffs[type as keyof typeof tariffs] || {});
  };

  const unitPrice = type && valChoice && tariffs[type as keyof typeof tariffs]
    ? (tariffs[type as keyof typeof tariffs] as Record<string,number>)[valChoice] ?? 0
    : 0;
  const total = unitPrice * qty;

  const handleAddToCart = () => {
    if (!type || !exactCard || !currency || !valChoice) {
      alert('Veuillez remplir toutes les informations de la carte avant d\'ajouter au panier.');
      return;
    }
    const category = type === 'gaming' ? 'Jeux' : type === 'apps' ? 'Applications' : 'ROBUX';
    addToCart({
      title: `${qty}x ${exactCard} (${category})`,
      desc: `${valChoice} | ${currency}`,
      totalPrice: total,
      qty,
    });
    setType(''); setExactCard(''); setCurrency(''); setValChoice(''); setQty(1);
  };

  const sendOrder = () => {
    if (!cart.length) { alert('Votre panier est vide.'); return; }
    if (!paymentMethod) { alert('Veuillez choisir un mode de paiement.'); return; }
    const id = genTransactionId();
    let details = '';
    let grand = 0;
    cart.forEach((item, i) => {
      grand += item.totalPrice;
      details += `*Article ${i + 1} :*%0A- ${item.title}%0A- Détails : ${item.desc}%0A- Prix : ${item.totalPrice.toLocaleString('fr-FR')} FCFA%0A%0A`;
    });
    const msg = `Bonjour 👋%0AJe souhaite valider ma commande :%0A%0A*ID Transaction : ${id}*%0A%0A${details}*Total à valider : ${grand.toLocaleString('fr-FR')} FCFA*%0AMéthode : ${paymentMethod}%0A%0AVoici ma capture d'écran de paiement ⬇️`;
    trackGa("purchase", {
      transaction_id: id,
      currency: "XAF",
      value: grand,
      items: cart.map((item) => ({ item_name: item.title, price: item.totalPrice, quantity: item.qty || 1 })),
    });
    clearCart();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  };

  const valLabel = type === 'robux' ? 'Quantité de ROBUX' : 'Valeur de la carte (en devise)';

  return (
    <>
      <Head>
        <title>Chreol Empire | Cartes Cadeaux</title>
        <meta name="description" content="Achetez vos cartes cadeaux PSN, iTunes, Roblox, Xbox, Nintendo, Free Fire au Cameroun." />
      </Head>

      <section className="hero" style={{ minHeight: '60vh' }}>
        <div className="hero-content">
          <h1>Cartes Cadeaux &amp; Jeux</h1>
          <p>PSN, iTunes, Roblox, Nintendo, Xbox, Free Fire, Fortnite et plus. Livraison 15-30 min.</p>
        </div>
        <div className="hero-image">
          <img src="/img/Psn gift card.jpg" alt="Cartes cadeaux" style={{ width: '100%', maxWidth: 450, borderRadius: 15, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} />
        </div>
      </section>

      <section className="card-selection" id="commander">
        <h2>Commander une Carte</h2>
        <p style={{ marginBottom: 16, color: 'var(--gold)', fontWeight: 600 }}>
          Toutes les cartes ci-dessous sont disponibles sur commande.
        </p>
        <div className="form-container">

          <div className="form-group">
            <label>Catégorie de carte</label>
            <select value={type} onChange={e => { setType(e.target.value); setExactCard(''); setValChoice(''); }}>
              <option value="" disabled>Sélectionnez une catégorie</option>
              <option value="gaming">🎮 Jeux &amp; Gaming</option>
              <option value="apps">📱 Applications</option>
              <option value="robux">🟠 ROBUX</option>
            </select>
          </div>

          <div className="form-group">
            <label>Carte exacte</label>
            <select value={exactCard} onChange={e => setExactCard(e.target.value)} disabled={!type}>
              <option value="" disabled>Sélectionnez une carte</option>
              {(specificCards[type] || []).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label>Devise de la carte</label>
            <select value={currency} onChange={e => setCurrency(e.target.value)}>
              <option value="" disabled>Sélectionnez une devise</option>
              {['USD 🇺🇸','EUR 🇪🇺','GBP 🇬🇧','CAD 🇨🇦','AUD 🇦🇺','BRL 🇧🇷','MXN 🇲🇽','SAR 🇸🇦','AED 🇦🇪','TRY 🇹🇷'].map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label>{valLabel}</label>
            <select value={valChoice} onChange={e => setValChoice(e.target.value)} disabled={!type}>
              <option value="" disabled>Sélectionnez une valeur</option>
              {getVals().map(v => (
                <option key={v} value={v}>{type === 'robux' ? `${v} ROBUX` : `${v} `}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Quantité</label>
            <input type="number" min={1} max={10} value={qty} onChange={e => setQty(parseInt(e.target.value) || 1)} />
          </div>

          <div className="price-display">
            <div className="price-label">Total estimé</div>
            <div className="price-amount" id="totalPrice">{total.toLocaleString('fr-FR')} FCFA</div>
          </div>

          <button className="btn-wa" onClick={handleAddToCart} style={{ background: 'linear-gradient(45deg, var(--gold), var(--gold-dark))', color: 'var(--black)', marginTop: 10, marginBottom: 20 }}>
            <i className="fas fa-cart-plus"></i> Ajouter au panier
          </button>

          <CartSection onSendOrder={sendOrder} totalLabel="Total à payer" />
        </div>
      </section>

      <section id="comment-ca-marche" className="how-it-works">
        <h2>Comment ça marche en 3 étapes</h2>
        <div className="steps-container">
          {[
            { icon: 'fa-shopping-cart', title: '1. Choisir', text: 'Sélectionnez votre carte et montant.' },
            { icon: 'fa-mobile-alt', title: '2. Payer', text: 'Payez via Orange Money ou MTN Mobile Money.' },
            { icon: 'fa-bolt', title: '3. Recevoir', text: 'Code livré par WhatsApp ou Email en 15-30 min.' },
          ].map(s => (
            <div key={s.title} className="step">
              <div className="step-icon"><i className={`fas ${s.icon}`}></i></div>
              <h3>{s.title}</h3><p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
