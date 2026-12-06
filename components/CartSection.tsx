import { useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { ussdCode, formatFCFA } from '@/lib/utils';
import { trackGa } from '@/lib/ga';
import type { PaymentMethod } from '@/types';

interface Props {
  onSendOrder: () => void;
  filterPayable?: (item: { totalPrice: number; _operation?: string }) => boolean;
  totalLabel?: string;
}

export default function CartSection({ onSendOrder, filterPayable, totalLabel = 'Total à payer' }: Props) {
  const { cart, removeFromCart, paymentMethod, setPaymentMethod, grandTotal } = useCart();

  useEffect(() => {
    if (cart.length === 0) return;
    trackGa("begin_checkout", {
      currency: "XAF",
      value: grandTotal,
      items: cart.map((item) => ({ item_name: item.title, price: item.totalPrice, quantity: item.qty || 1 })),
    });
    // Une seule fois à l'arrivée sur le paiement, pas à chaque changement de panier.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (cart.length === 0) return null;

  const payableTotal = filterPayable
    ? cart.filter(filterPayable).reduce((s, i) => s + i.totalPrice, 0)
    : grandTotal;

  const ussd = paymentMethod && payableTotal > 0
    ? ussdCode(paymentMethod as 'MTN' | 'OM', payableTotal)
    : '';

  const selectMethod = (m: PaymentMethod) => setPaymentMethod(paymentMethod === m ? '' : m);

  return (
    <div id="cartSection" style={{ marginTop: 10, borderTop: '1px solid rgba(212,175,55,0.2)', paddingTop: 20 }}>
      <h3 style={{ color: 'var(--gold)', marginBottom: 15 }}>
        <i className="fas fa-shopping-basket"></i> Votre Panier
      </h3>

      <div id="cartItems" style={{ marginBottom: 20 }}>
        {cart.map((item, i) => (
          <div key={i} className="cart-item">
            <div className="cart-item-details">
              <div className="cart-item-title">{item.title}</div>
              <div className="cart-item-desc">{item.desc}</div>
            </div>
            <div className="cart-item-price">
              {formatFCFA(item._displayPrice !== undefined ? item._displayPrice : item.totalPrice)}
            </div>
            <button className="btn-remove-cart" onClick={() => removeFromCart(i)}>
              <i className="fas fa-trash"></i>
            </button>
          </div>
        ))}
      </div>

      <div className="price-display" style={{ background: 'rgba(212,175,55,0.15)' }}>
        <div className="price-label">{totalLabel}</div>
        <div className="price-amount">{formatFCFA(payableTotal)}</div>
      </div>

      {payableTotal > 0 && (
        <div className="payment-section">
          <label>Mode de Paiement</label>
          <div className="payment-grid">
            <div
              className={`pay-card${paymentMethod === 'MTN' ? ' active-mtn' : ''}`}
              onClick={() => selectMethod('MTN')}
            >
              🟡 MTN Money
            </div>
            <div
              className={`pay-card${paymentMethod === 'OM' ? ' active-om' : ''}`}
              onClick={() => selectMethod('OM')}
            >
              🟠 Orange Money
            </div>
          </div>

          {ussd && (
            <div className="ussd-box">
              <div>
                {paymentMethod === 'MTN' ? (
                  <><span style={{ color: '#ffcc00', fontWeight: 'bold' }}>MTN Money (Flotte)</span><br /><small style={{ color: '#A0A0A0' }}>Nom : ETS Contant</small></>
                ) : (
                  <><span style={{ color: '#ff6600', fontWeight: 'bold' }}>Orange Money (Transfert UV)</span><br /><small style={{ color: '#A0A0A0' }}>Nom : Ets Tagny</small></>
                )}
              </div>
              <div className="ussd-code">{ussd}</div>
              <div className="ussd-action">Action : Tapez ce code pour valider le paiement.</div>
            </div>
          )}

          <div className="screenshot-notice">
            ⚠️ <b>IMPORTANT :</b> Joignez la <b>capture d&apos;écran</b> du paiement à votre message WhatsApp pour que votre demande soit traitée immédiatement.
          </div>
        </div>
      )}

      <button className="btn-wa" onClick={onSendOrder}>
        Finaliser la demande sur WhatsApp <i className="fab fa-whatsapp"></i>
      </button>
    </div>
  );
}
