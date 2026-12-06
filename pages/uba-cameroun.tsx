import Head from 'next/head';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import CartSection from '@/components/CartSection';
import { WHATSAPP_NUMBER } from '@/lib/constants';
import { calcUbaFee, genTransactionId, formatFCFA } from '@/lib/utils';
import { trackGa } from '@/lib/ga';

type UbaTab = 'recharge' | 'achat';
type SegmentId = 'seg1' | 'seg2' | 'seg3';

const SEGMENTS: Record<SegmentId, { name: string; price: number }> = {
  seg1: { name: 'Segment I',   price: 10500 },
  seg2: { name: 'Segment II',  price: 17500 },
  seg3: { name: 'Segment III', price: 25000 },
};

export default function UbaPage() {
  const { cart, addToCart, clearCart, paymentMethod } = useCart();
  const [tab, setTab] = useState<UbaTab>('recharge');

  // Recharge state
  const [card6, setCard6] = useState('');
  const [card4, setCard4] = useState('');
  const [clientId, setClientId] = useState('');
  const [rechargeAmt, setRechargeAmt] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  // Achat state
  const [selectedSeg, setSelectedSeg] = useState<SegmentId | null>(null);
  const [seg1Val, setSeg1Val] = useState(10500);
  const [ownerName, setOwnerName] = useState('');

  const rechargeAmount = parseInt(rechargeAmt) || 0;
  const fee = calcUbaFee(rechargeAmount);
  const rechargeTotal = rechargeAmount + fee;

  const segPrice = selectedSeg
    ? selectedSeg === 'seg1' ? seg1Val : SEGMENTS[selectedSeg].price
    : 0;

  const handleAddRecharge = () => {
    if (!card6 || !card4 || !clientId || !fullName || !phone || rechargeAmount < 1500) {
      alert('Veuillez remplir tous les champs obligatoires (*) et entrer un montant minimum de 1 500 FCFA.');
      return;
    }
    addToCart({
      title: `Recharge UBA: ${formatFCFA(rechargeAmount)}`,
      desc: `Carte: ${card6}******${card4} | ID: ${clientId} | Client: ${fullName} | Tél: ${phone}`,
      totalPrice: rechargeTotal,
      qty: 1,
    });
    setCard6(''); setCard4(''); setClientId(''); setRechargeAmt(''); setFullName(''); setPhone('');
  };

  const handleAddAchat = () => {
    if (!selectedSeg) { alert('Veuillez sélectionner un segment de carte.'); return; }
    if (!ownerName) { alert('Veuillez entrer le nom complet du bénéficiaire.'); return; }
    addToCart({
      title: `Achat Carte UBA (${SEGMENTS[selectedSeg].name})`,
      desc: `Bénéficiaire: ${ownerName}`,
      totalPrice: segPrice,
      qty: 1,
    });
    setSelectedSeg(null); setOwnerName(''); setSeg1Val(10500);
  };

  const sendOrder = () => {
    if (!cart.length) { alert('Votre panier est vide.'); return; }
    if (!paymentMethod) { alert('Veuillez choisir un mode de paiement.'); return; }
    const id = genTransactionId();
    let details = '';
    let grand = 0;
    cart.forEach((item, i) => {
      grand += item.totalPrice;
      details += `*Article ${i + 1} :*%0A- ${item.title}%0A- ${item.desc}%0A- Prix : ${item.totalPrice.toLocaleString('fr-FR')} FCFA%0A%0A`;
    });
    const msg = `Bonjour 👋%0ACommande UBA :%0A%0A*ID : ${id}*%0A%0A${details}*Total : ${grand.toLocaleString('fr-FR')} FCFA*%0AMéthode : ${paymentMethod}%0A%0ACapture ci-jointe ⬇️`;
    trackGa("purchase", {
      transaction_id: id,
      currency: "XAF",
      value: grand,
      items: cart.map((item) => ({ item_name: item.title, price: item.totalPrice, quantity: item.qty || 1 })),
    });
    clearCart();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  };

  return (
    <>
      <Head>
        <title>Chreol Empire | UBA Cameroun — Cartes Visa Prépayées</title>
        <meta name="description" content="Achat et recharge de cartes Visa prépayées UBA au Cameroun. Paiement Mobile Money MTN/Orange." />
      </Head>

      <section className="hero" style={{ minHeight: '60vh' }}>
        <div className="hero-content">
          <h1>Cartes Visa UBA Cameroun</h1>
          <p>Achat et recharge instantanée de vos cartes Visa prépayées UBA. Sécurisé, rapide et fiable.</p>
          <a href="#commander" className="cta-button">Commander / Recharger <i className="fas fa-credit-card"></i></a>
        </div>
        <div className="hero-image">
          <img src="/img/uba_hero.png" alt="Carte Visa UBA" style={{ width: '100%', maxWidth: 500, borderRadius: 15, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} />
        </div>
      </section>

      <section className="service-detail" id="commander">
        <div className="service-container">

          {/* Tabs */}
          <div className="service-tabs">
            <button className={`tab-btn${tab === 'recharge' ? ' active' : ''}`} onClick={() => setTab('recharge')}>
              <i className="fas fa-sync-alt"></i> Recharger ma Carte
            </button>
            <button className={`tab-btn${tab === 'achat' ? ' active' : ''}`} onClick={() => setTab('achat')}>
              <i className="fas fa-credit-card"></i> Acheter une Carte
            </button>
          </div>

          {/* Recharge tab */}
          {tab === 'recharge' && (
            <div className="service-layout">
              <div className="service-info">
                <h2>Recharge Carte Visa UBA</h2>
                <p style={{ fontSize: '0.9rem', opacity: 0.75, marginBottom: 20 }}>Alimentez votre carte UBA instantanément via Mobile Money (MTN / Orange).</p>
                <h4 style={{ color: 'var(--gold)', marginBottom: 12, fontFamily: "'JetBrains Mono', monospace", fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: 1 }}>Grille de frais</h4>
                <ul className="price-grid">
                  {[
                    ['1 500 – 20 000 FCFA', '+1 500 FCFA'],
                    ['20 001 – 50 000 FCFA', '+2 000 FCFA'],
                    ['50 001 – 100 000 FCFA', '5% de frais'],
                    ['100 001 – 350 000 FCFA', '4% de frais'],
                    ['350 001 – 500 000 FCFA', '3% de frais'],
                  ].map(([range, f]) => (
                    <li key={range}><span>{range}</span> <strong>{f}</strong></li>
                  ))}
                </ul>
              </div>

              <div className="order-form">
                <div style={{ background: '#C0392B', color: '#fff', padding: '14px 18px', borderRadius: 10, marginBottom: 24, fontSize: '0.88rem', lineHeight: 1.5, borderLeft: '5px solid #F1C40F' }}>
                  <i className="fas fa-lock"></i> <strong>Sécurité :</strong> Vos données de carte sont utilisées uniquement pour identifier le compte à créditer. Nous ne stockons aucune information sensible.
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
                  <div className="form-group">
                    <label>6 PREMIERS CHIFFRES *</label>
                    <input type="text" placeholder="Ex: 402156" maxLength={6} inputMode="numeric" value={card6} onChange={e => setCard6(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>4 DERNIERS CHIFFRES *</label>
                    <input type="text" placeholder="Ex: 1121" maxLength={4} inputMode="numeric" value={card4} onChange={e => setCard4(e.target.value)} />
                  </div>
                </div>

                <div className="form-group">
                  <label>ID CLIENT (AU DOS DE LA CARTE) *</label>
                  <input type="text" placeholder="10 chiffres au dos de la carte" maxLength={10} inputMode="numeric" value={clientId} onChange={e => setClientId(e.target.value)} />
                </div>

                <div className="form-group">
                  <label>MONTANT À CRÉDITER (FCFA) *</label>
                  <input type="number" placeholder="Minimum 1 500 F" min={1500} value={rechargeAmt} onChange={e => setRechargeAmt(e.target.value)} />
                </div>

                <div className="form-group">
                  <label>NOM &amp; PRÉNOM *</label>
                  <input type="text" placeholder="Ex: Jean Dupont" value={fullName} onChange={e => setFullName(e.target.value)} />
                </div>

                <div className="form-group">
                  <label>NUMÉRO DE TÉLÉPHONE *</label>
                  <input type="tel" placeholder="Ex: 697657734" maxLength={9} value={phone} onChange={e => setPhone(e.target.value)} />
                </div>

                <div className="price-display" style={{ marginTop: 24, padding: 20, background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.2)', borderRadius: 14 }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Total à payer (frais inclus) :</span>
                  <h3 style={{ fontSize: '2.2rem', color: 'var(--gold)', margin: '6px 0' }}>{formatFCFA(rechargeTotal)}</h3>
                  {fee > 0 && <small style={{ color: 'var(--gold-light)', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem' }}>(Frais: {formatFCFA(fee)})</small>}
                </div>

                <button className="btn-primary" style={{ marginTop: 20, width: '100%' }} onClick={handleAddRecharge}>
                  <i className="fas fa-cart-plus"></i> Ajouter au Panier
                </button>
              </div>
            </div>
          )}

          {/* Achat tab */}
          {tab === 'achat' && (
            <div className="service-layout">
              <div className="service-info">
                <h2>Commander une Carte Visa UBA</h2>
                <p style={{ fontSize: '0.9rem', opacity: 0.75, marginBottom: 24 }}>Obtenez votre carte physique activée à Douala (Deido). Choisissez le segment adapté.</p>
                <div className="card-tiers">
                  {([
                    { id: 'seg1', label: 'Segment I', usage: 'Usage Standard', price: '10 500 FCFA', features: ['Plafond: 2.5M / mois', 'Validité: 2 ou 3 ans', 'Activation: 15 min (Deido)'] },
                    { id: 'seg2', label: 'Segment II', usage: 'Usage Avancé', price: '17 500 FCFA', features: ['Plafond: 4.5M / mois', 'Assurance Achats', 'Activation Express'] },
                    { id: 'seg3', label: 'Segment III', usage: 'Usage Business', price: '25 000 FCFA', features: ['Plafond: 10M / mois', 'Support VIP 24/7', 'Retraits GAB illimités'] },
                  ] as const).map(s => (
                    <div key={s.id} className={`tier-card${selectedSeg === s.id ? ' selected' : ''}`} onClick={() => setSelectedSeg(s.id)}>
                      <div className="tier-header"><h4>{s.label}</h4><p>{s.usage}</p></div>
                      <div className="price">{s.price}</div>
                      <ul className="tier-features">
                        {s.features.map(f => <li key={f}><i className="fas fa-check" style={{ color: 'var(--gold)', marginRight: 6 }}></i>{f}</li>)}
                      </ul>
                      {s.id === 'seg1' && selectedSeg === 'seg1' && (
                        <div id="validityGroup" style={{ marginTop: 12 }}>
                          <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Validité</label>
                          <select value={seg1Val} onChange={e => setSeg1Val(parseInt(e.target.value))} style={{ width: '100%', marginTop: 6, background: 'var(--black-light)', color: 'var(--text)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: 8, padding: '8px 12px' }}>
                            <option value={10500}>2 ans — 10 500 FCFA</option>
                            <option value={13500}>3 ans — 13 500 FCFA</option>
                          </select>
                        </div>
                      )}
                      <div className="select-indicator">{selectedSeg === s.id ? '✓ Sélectionné' : 'Sélectionner'}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-form">
                <div className="price-display" style={{ marginBottom: 24 }}>
                  <div className="price-label">Segment sélectionné</div>
                  <div className="price-amount">{selectedSeg ? SEGMENTS[selectedSeg].name : 'Aucun sélectionné'}</div>
                  <div style={{ color: 'var(--gold)', fontWeight: 800, fontSize: '1.5rem', marginTop: 8 }}>{segPrice > 0 ? formatFCFA(segPrice) : '0 FCFA'}</div>
                </div>

                <div className="form-group">
                  <label>NOM &amp; PRÉNOM DU BÉNÉFICIAIRE *</label>
                  <input type="text" placeholder="Ex: Jean Dupont" value={ownerName} onChange={e => setOwnerName(e.target.value)} />
                </div>

                <button className="btn-primary" style={{ width: '100%' }} onClick={handleAddAchat}>
                  <i className="fas fa-cart-plus"></i> Ajouter au Panier
                </button>
              </div>
            </div>
          )}

          <div style={{ marginTop: 30 }}>
            <CartSection onSendOrder={sendOrder} totalLabel="Total à payer" />
          </div>
        </div>
      </section>
    </>
  );
}
