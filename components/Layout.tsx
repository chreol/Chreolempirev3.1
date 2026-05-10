import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import ContactModal from './ContactModal';

interface Props {
  children: React.ReactNode;
}

export default function Layout({ children }: Props) {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <Header onContactOpen={() => setContactOpen(true)} />
      <main>{children}</main>
      <Footer />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

      {/* Floating WhatsApp button */}
      <div className="floating-actions">
        <div className="wa-float" onClick={() => setContactOpen(true)}>
          <i className="fab fa-whatsapp"></i>
          <span className="wa-tooltip">Besoin d&apos;aide ? Contactez-nous</span>
        </div>
      </div>

      {/* SVG noise overlay */}
      <svg style={{ display: 'none' }}>
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={3} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope={0.05} />
          </feComponentTransfer>
        </filter>
      </svg>
      <div className="noise-overlay"></div>
    </>
  );
}
