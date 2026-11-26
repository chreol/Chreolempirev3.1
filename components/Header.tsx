import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/router';

export default function Header({ onContactOpen }: { onContactOpen: () => void }) {
  const { cart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToCart = () => {
    const el = document.getElementById('cartSection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else router.push('/cartes-cadeaux#cartSection');
  };

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="logo-area" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div className="logo">
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'inherit' }}>
            <img src="/img/logo.jpg" alt="Chreol Empire Logo" />
            <span>CHREOL EMPIRE</span>
          </Link>
        </div>
        <Link href="/cartes-cadeaux" className="btn-nav-left">Boutique</Link>
      </div>

      <div className="menu-toggle" id="mobile-menu" onClick={() => setMenuOpen(o => !o)}>
        <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </div>

      <nav className={menuOpen ? 'active' : ''}>
        <Link href="/">Accueil</Link>
        <div className="dropdown">
          <a href="#" className="dropbtn">Services <i className="fas fa-caret-down"></i></a>
          <div className="dropdown-content">
            <Link href="/cartes-cadeaux">Cartes Cadeaux &amp; Jeux</Link>
            <Link href="/uba-cameroun">UBA Cameroun</Link>
            <Link href="/coupons-codes">Coupons &amp; Codes</Link>
            <Link href="/paypal">PayPal Europe</Link>
            <Link href="/crypto">Crypto &amp; Monnaies</Link>
          </div>
        </div>
        <Link href="/blog">Blog</Link>
        <Link href="/#temoignages">Avis</Link>
        {cart.length > 0 && (
          <div className="nav-cart" id="navCart" onClick={scrollToCart} style={{ cursor: 'pointer' }}>
            <i className="fas fa-shopping-basket"></i>
            <span className="cart-count-badge" id="navCartCount">{cart.length}</span>
          </div>
        )}
        <a href="#" onClick={e => { e.preventDefault(); onContactOpen(); }} className="btn-contact">Contact</a>
      </nav>
    </header>
  );
}
