export default function Footer() {
  return (
    <footer id="contact">
      <div className="footer-content">
        <div className="footer-info">
          <h3>CHREOL EMPIRE</h3>
          <p>L&apos;autorité du marché Camerounais en services digitaux.</p>
        </div>
        <div className="footer-links">
          <h4>Contactez-nous</h4>
          <ul>
            <li>
              <i className="fas fa-map-marker-alt"></i>{' '}
              <a href="https://www.google.com/maps/search/Chreol+EMPIRE+Vallée+3+Deido+Douala/" target="_blank" rel="noopener noreferrer">
                Vallée 3, Boutiques Deido, Douala
              </a>
            </li>
            <li><i className="fas fa-phone"></i> <a href="tel:+237694360978">+237 694 360 978</a></li>
            <li><i className="fab fa-whatsapp"></i> <a href="https://wa.me/237697657734" target="_blank" rel="noopener noreferrer">+237 697 657 734</a></li>
            <li><i className="fas fa-envelope"></i> <a href="mailto:chreolempire00@gmail.com">chreolempire00@gmail.com</a></li>
          </ul>
        </div>
        <div className="footer-socials">
          <h4>Suivez-nous</h4>
          <div className="social-icons">
            <a href="https://www.facebook.com/chreolempire" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/chreolempire" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="https://t.me/chreolempireBot" target="_blank" rel="noopener noreferrer" aria-label="Telegram"><i className="fab fa-telegram-plane"></i></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2012 - 2026 CHREOL EMPIRE. Tous droits réservés. 🇨🇲</p>
      </div>
    </footer>
  );
}
