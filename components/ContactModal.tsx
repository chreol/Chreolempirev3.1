import { useState } from 'react';
import { WHATSAPP_NUMBER } from '@/lib/constants';

interface Props {
  open: boolean;
  onClose: () => void;
  prefill?: string;
}

export default function ContactModal({ open, onClose, prefill = '' }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(prefill);

  if (!open) return null;

  const send = () => {
    if (!name || !phone || !message) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    const msg = `Bonjour%20👋%0ANom%20:%20${encodeURIComponent(name)}%0ATél%20:%20${encodeURIComponent(phone)}%0AEmail%20:%20${encodeURIComponent(email)}%0AMessage%20:%20${encodeURIComponent(message)}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    onClose();
  };

  return (
    <div id="contactModal" className="modal" style={{ display: 'flex' }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-form-content">
        <span className="close-contact-modal" onClick={onClose}>&times;</span>
        <h2>Nous envoyer un message</h2>
        <p>Besoin de passer commande ou autres choses ? Remplissez le formulaire ci-dessous.</p>
        <div className="contact-form-group">
          <input type="text" placeholder="Nom complet" required value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="contact-form-group">
          <input type="tel" placeholder="Téléphone" required value={phone} onChange={e => setPhone(e.target.value)} />
        </div>
        <div className="contact-form-group">
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="contact-form-group">
          <textarea placeholder="Message ou description du besoin" rows={4} required value={message} onChange={e => setMessage(e.target.value)} />
        </div>
        <button onClick={send} className="btn-wa">
          Envoyer le message <i className="fab fa-whatsapp"></i>
        </button>
      </div>
    </div>
  );
}
