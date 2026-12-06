import Head from 'next/head';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { computeCouponNet, genTransactionId, formatFCFA } from '@/lib/utils';
import { WHATSAPP_NUMBER } from '@/lib/constants';
import { trackGa } from '@/lib/ga';

export default function CouponsPage() {
  const { cart, addToCart, clearCart } = useCart();
  const [couponType, setCouponType] = useState('PCS');
  const [value, setValue] = useState('');
  const [codes, setCodes] = useState('');
  const [beneficiary, setBeneficiary] = useState('');
  const [network, setNetwork] = useState('Orange Money');
  const [phone, setPhone] = useState('');

  const numVal = parseFloat(value) || 0;
  const net = numVal > 0 ? computeCouponNet(couponType, numVal) : 0;
  const rateInfo = numVal > 0
    ? couponType === 'PCS'
      ? `${numVal}€ − 7% = ${(numVal * 0.93).toFixed(2)}€ × 440 FCFA/€ = ${net.toLocaleString('fr-FR')} FCFA`
      : `${numVal}€ × 440 FCFA/€ = ${net.toLocaleString('fr-FR')} FCFA`
    : '';

  const handleAddToCart = () => {
    if (!value || !codes || !beneficiary || !phone) {
      alert('Veuillez remplir tous les champs obligatoires (valeur, code(s), nom, téléphone).');
      return;
    }
    const typeFull = couponType === 'PCS' ? 'PCS Mastercard' : 'Transcash';
    const codesLines = codes.split('\n').map(l => l.trim()).filter(Boolean).join(' / ');
    addToCart({
      title: `Échange ${typeFull} — ${numVal}€`,
      desc: `Codes: ${codesLines} | ${formatFCFA(net)} → ${network}: ${phone} (${beneficiary})`,
      totalPrice: 0,
      qty: 1,
      _couponCodes: codes,
      _beneficiary: beneficiary,
      _network: network,
      _phone: phone,
      _typeFull: typeFull,
      _value: value,
      _net: net,
    });
    setValue(''); setCodes(''); setBeneficiary(''); setPhone('');
  };

  const sendOrder = () => {
    if (!cart.length) { alert('Votre panier est vide.'); return; }
    const id = genTransactionId();
    let details = '';
    let grandTotal = 0;
    cart.forEach((item, i) => {
      grandTotal += item._net || 0;
      if (item._couponCodes) {
        const codesLines = item._couponCodes.split('\n').map((l: string) => l.trim()).filter(Boolean).join('%0A    ');
        details += `*Échange ${i + 1} :*%0A`;
        details += `- Type : ${encodeURIComponent(item._typeFull || '')}%0A`;
        details += `- Valeur : ${encodeURIComponent(item._value || '')}€%0A`;
        details += `- Code(s) :%0A    ${codesLines}%0A`;
        details += `- Réception : ${encodeURIComponent(item._network || '')} — ${encodeURIComponent(item._phone || '')} (${encodeURIComponent(item._beneficiary || '')})%0A`;
        details += `- Montant net : *${(item._net || 0).toLocaleString('fr-FR')} FCFA*%0A%0A`;
      } else {
        details += `*Article ${i + 1} :* ${encodeURIComponent(item.title)}%0A${encodeURIComponent(item.desc)}%0A%0A`;
      }
    });
    const totalLine = grandTotal > 0 ? `%0A*Total net à recevoir : ${grandTotal.toLocaleString('fr-FR')} FCFA*` : '';
    const msg = `Bonjour 👋%0A*Demande(s) d'échange de coupons*%0A%0A*ID : ${id}*%0A%0A${details}${totalLine}`;
    const gaItems = cart.map((item) => ({ item_name: item.title, price: item._net || item.totalPrice, quantity: item.qty || 1 }));
    trackGa("begin_checkout", { currency: "XAF", value: grandTotal, items: gaItems });
    trackGa("purchase", { transaction_id: id, currency: "XAF", value: grandTotal, items: gaItems });
    clearCart();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  };

  const totalNet = cart.reduce((s, i) => s + (i._net || 0), 0);

  return (
    <>
      <Head>
        <title>Chreol Empire | Coupons &amp; Codes</title>
        <meta name="description" content="Échange et déchargement de coupons PCS Mastercard, Transcash et Neosurf en FCFA au Cameroun." />
      </Head>

      <section className="hero" style={{ minHeight: '60vh' }}>
        <div className="hero-content">
          <h1>Échange de Coupons &amp; Codes</h1>
          <p>Déchargez vos coupons PCS, Transcash ou Neosurf en toute simplicité. Recevez votre paiement par Mobile Money.</p>
          <a href="#commander" className="cta-button">Échanger mon coupon <i className="fas fa-ticket-alt"></i></a>
        </div>
        <div className="hero-image">
          <img src="/img/coupons_hero.png" alt="Coupons & Codes" style={{ width: '100%', maxWidth: 500, borderRadius: 15, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} />
        </div>
      </section>

      <section className="card-selection" id="commander">
        <h2>Échangez vos Coupons</h2>
        <div className="form-container">

          {/* Taux */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.25)', borderRadius: 14, padding: 20, marginBottom: 30 }}>
            <div style={{ textAlign: 'center', flex: 1, minWidth: 140 }}>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 1, color: 'var(--gold)', fontFamily: "'JetBrains Mono', monospace", marginBottom: 6 }}>PCS Mastercard</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: "'JetBrains Mono', monospace" }}>(montant − 7%) × <span style={{ color: 'var(--gold)' }}>440</span></div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>Commission 7% déduite</div>
            </div>
            <div style={{ width: 1, background: 'rgba(212,175,55,0.2)', alignSelf: 'stretch' }}></div>
            <div style={{ textAlign: 'center', flex: 1, minWidth: 140 }}>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 1, color: 'var(--gold)', fontFamily: "'JetBrains Mono', monospace", marginBottom: 6 }}>Transcash</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: "'JetBrains Mono', monospace" }}>montant × <span style={{ color: 'var(--gold)' }}>440</span></div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>Taux plein, sans frais</div>
            </div>
          </div>

          <h3 style={{ color: 'var(--gold)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 20, fontFamily: "'JetBrains Mono', monospace" }}>🏷️ Détails du Coupon</h3>

          <div className="form-grid">
            <div className="form-group">
              <label>Type de Coupon</label>
              <select value={couponType} onChange={e => setCouponType(e.target.value)}>
                <option value="PCS">PCS Mastercard</option>
                <option value="Transcash">Transcash</option>
              </select>
            </div>
            <div className="form-group">
              <label>Valeur totale du/des coupon(s) (€ Euro)</label>
              <input type="number" placeholder="Ex: 50" min={10} step={5} value={value} onChange={e => setValue(e.target.value)} />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 28 }}>
            <label>Entrez le(s) code(s) de coupon</label>
            <textarea rows={4} placeholder={"Un code par ligne si vous avez plusieurs coupons\nEx: 4111-2233-4455-6677\n    5522-3344-5566-7788"} style={{ resize: 'vertical', minHeight: 110 }} value={codes} onChange={e => setCodes(e.target.value)} />
            <small style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 6, display: 'block' }}>💡 Plusieurs coupons ? Entrez un code par ligne.</small>
          </div>

          <h3 style={{ color: 'var(--gold)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 20, fontFamily: "'JetBrains Mono', monospace" }}>📱 Réception Mobile Money</h3>

          <div className="form-group">
            <label>Nom &amp; Prénom du bénéficiaire</label>
            <input type="text" placeholder="Ex: Jean Dupont" value={beneficiary} onChange={e => setBeneficiary(e.target.value)} />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Réseau Mobile</label>
              <select value={network} onChange={e => setNetwork(e.target.value)}>
                <option value="Orange Money">🟠 ORANGE Money</option>
                <option value="MTN Money">🟡 MTN Money</option>
              </select>
            </div>
            <div className="form-group">
              <label>Numéro de téléphone</label>
              <input type="tel" placeholder="Ex: 697 657 734" maxLength={9} value={phone} onChange={e => setPhone(e.target.value)} />
            </div>
          </div>

          <div className="price-display" style={{ background: 'rgba(37,211,102,0.07)', borderColor: 'rgba(37,211,102,0.35)', marginTop: 10 }}>
            <div className="price-label" style={{ color: '#25D366' }}>💰 Montant net à recevoir</div>
            <div className="price-amount">{net > 0 ? formatFCFA(net) : '0 FCFA'}</div>
            {rateInfo && <small style={{ color: 'var(--text-muted)', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem', marginTop: 6, display: 'block' }}>{rateInfo}</small>}
          </div>

          <button className="btn-wa" onClick={handleAddToCart} style={{ background: 'linear-gradient(45deg, var(--gold), var(--gold-dark))', color: 'var(--black)', marginTop: 10 }}>
            <i className="fas fa-cart-plus"></i> Ajouter au panier
          </button>

          {cart.length > 0 && (
            <div style={{ marginTop: 30, borderTop: '1px solid rgba(212,175,55,0.2)', paddingTop: 30 }}>
              <h3 style={{ color: 'var(--gold)', marginBottom: 15 }}><i className="fas fa-shopping-basket"></i> Vos demandes d&apos;échange</h3>
              <div style={{ marginBottom: 20 }}>
                {cart.map((item, i) => (
                  <div key={i} className="cart-item">
                    <div className="cart-item-details">
                      <div className="cart-item-title">{item.title}</div>
                      <div className="cart-item-desc">{item.desc}</div>
                    </div>
                    <div className="cart-item-price" style={{ color: '#25D366' }}>{formatFCFA(item._net || 0)}</div>
                  </div>
                ))}
              </div>
              <div className="price-display" style={{ background: 'rgba(37,211,102,0.07)', borderColor: 'rgba(37,211,102,0.35)' }}>
                <div className="price-label" style={{ color: '#25D366' }}>💰 Total net à recevoir</div>
                <div className="price-amount">{formatFCFA(totalNet)}</div>
              </div>
              <div className="screenshot-notice" style={{ marginTop: 20, marginBottom: 20 }}>
                ⚠️ <b>IMPORTANT :</b> Après envoi, transmettez la <b>capture d&apos;écran du/des coupon(s)</b> sur WhatsApp. Le paiement Mobile Money sera effectué dès vérification des codes.
              </div>
              <button className="btn-wa" onClick={sendOrder}>
                ✅ Envoyer la demande sur WhatsApp <i className="fab fa-whatsapp"></i>
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
