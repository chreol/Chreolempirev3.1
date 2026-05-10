import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { reviews } from '@/lib/constants';

export default function Home() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;
    const html = [...reviews, ...reviews].map(r =>
      `<div class="review-card">
        <div class="review-stars">${'<i class="fas fa-star"></i>'.repeat(r.stars)}</div>
        <div class="review-text">"${r.text}"</div>
        <div class="review-author">- ${r.name}</div>
      </div>`
    ).join('');
    marqueeRef.current.innerHTML = html;
  }, []);

  // Hero card stack animation
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLImageElement>('.card-stack .card');
    if (!cards.length) return;
    let idx = 0;
    const positions = [
      { transform: 'translateX(0px) translateY(0px) rotate(-5deg)', zIndex: 5 },
      { transform: 'translateX(20px) translateY(-15px) rotate(3deg)', zIndex: 4 },
      { transform: 'translateX(-15px) translateY(10px) rotate(-8deg)', zIndex: 3 },
      { transform: 'translateX(30px) translateY(20px) rotate(5deg)', zIndex: 2 },
      { transform: 'translateX(-25px) translateY(-10px) rotate(-3deg)', zIndex: 1 },
      { transform: 'translateX(10px) translateY(30px) rotate(7deg)', zIndex: 0 },
      { transform: 'translateX(-10px) translateY(-25px) rotate(-6deg)', zIndex: 0 },
    ];
    const apply = () => {
      cards.forEach((c, i) => {
        const p = positions[(i + idx) % positions.length];
        c.style.transform = p.transform;
        c.style.zIndex = String(p.zIndex);
      });
    };
    apply();
    const t = setInterval(() => { idx = (idx + 1) % cards.length; apply(); }, 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <Head>
        <title>Chreol Empire | Cartes Cadeaux &amp; Services Digitaux</title>
        <meta name="description" content="Cartes cadeaux PSN, iTunes, Roblox, Nintendo, Xbox, Free Fire et autres. Livraison rapide par email, WhatsApp, SMS." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Le Premium des Services Digitaux</h1>
          <p>Cartes cadeaux PSN, iTunes, Roblox, Nintendo, Xbox, Free Fire et bien plus. Livraison express garantie par Email, WhatsApp ou SMS.</p>
          <Link href="/cartes-cadeaux" className="cta-button">Commander Maintenant <i className="fas fa-arrow-right"></i></Link>
        </div>
        <div className="hero-image">
          <div className="card-stack" id="heroCardStack">
            {['Psn gift card.jpg','uba_hero.png','paypal_hero.png','crypto_hero.png','coupons_hero.png','Carte Cadeau Roblox.png','Carte Cadeau Itunes.png'].map((src, i) => (
              <img key={i} src={`/img/${src}`} className="card" alt={src.split('.')[0]} />
            ))}
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section id="comment-ca-marche" className="how-it-works">
        <h2>Comment ça marche en 3 étapes</h2>
        <div className="steps-container">
          {[
            { icon: 'fa-shopping-cart', title: '1. Choisir', text: 'Sélectionnez votre produit et montant.' },
            { icon: 'fa-mobile-alt', title: '2. Payer', text: 'Réglez en toute sécurité via Orange/MTN Mobile Money.' },
            { icon: 'fa-bolt', title: '3. Recevoir', text: 'Livraison instantanée par WhatsApp, Email ou SMS.' },
          ].map(s => (
            <div key={s.title} className="step">
              <div className="step-icon"><i className={`fas ${s.icon}`}></i></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Produits */}
      <section id="produits" className="products">
        <h2>Nos Offres Phares</h2>
        <div className="products-grid">
          {[
            { icon: 'fa-gamepad', title: 'Cartes Cadeaux', text: 'PSN, iTunes, Roblox, Xbox, Nintendo, Free Fire, Fortnite...', price: 'Livraison 15-30 min', href: '/cartes-cadeaux', cta: 'Acheter' },
            { icon: 'fa-credit-card', title: 'UBA Cameroun', text: 'Cartes prépayées Visa UBA. Recharges rapides.', price: 'À partir de 10 500 FCFA', href: '/uba-cameroun', cta: 'Acheter' },
            { icon: 'fa-ticket-alt', title: 'Coupons & Codes', text: 'Échange / Déchargement PCS Mastercard, Transcash.', price: '20€ = 8 800 FCFA', href: '/coupons-codes', cta: 'Échanger' },
            { icon: 'fab fa-paypal', title: 'PayPal Europe', text: 'Recharge, Vente ou Achat de solde PayPal Europe.', price: 'Taux très compétitifs', href: '/paypal', cta: 'Contacter' },
            { icon: 'fab fa-bitcoin', title: 'Crypto & Monnaies', text: 'Achat et vente de Bitcoin, USDT, USDC, TRX en FCFA.', price: 'Transfert direct Momo', href: '/crypto', cta: 'Trader' },
          ].map(p => (
            <div key={p.title} className="product-card">
              <div className="icon-wrap"><i className={`fas ${p.icon}`}></i></div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="price">{p.price}</div>
              <Link href={p.href} className="btn-buy">{p.cta} <i className="fas fa-arrow-right"></i></Link>
            </div>
          ))}
        </div>
      </section>

      {/* Témoignages */}
      <section id="temoignages" className="testimonials">
        <h2>Ce que disent nos clients</h2>
        <div className="marquee-wrapper">
          <div className="marquee" ref={marqueeRef}></div>
        </div>
      </section>
    </>
  );
}
