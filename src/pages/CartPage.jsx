import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiTrash2, FiShoppingBag, FiCheckCircle, FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { createRecord } from "../data/api";

const money = value => "₹" + Number(value).toFixed(2);
const CartPage = () => {
  const { cartItems, clearCart, totalPrice, totalQuantity } = useCart();
  const [status, setStatus] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [busy, setBusy] = useState(false);
  const confirm = useRef(null);
  const orderConfirm = useRef(null);
  const request = useRef(null);
  const openReview = () => { setStatus(""); orderConfirm.current.showModal(); };
  const placeOrder = async () => {
    if (busy || !cartItems.length) return;
    const items = cartItems.map(({ id, quantity }) => ({ id, quantity }));
    const signature = JSON.stringify(items);
    if (request.current?.signature !== signature) request.current = { signature, id: crypto.randomUUID() };
    setStatus("");
    setBusy(true);
    try {
      const record = await createRecord("orders", { items }, request.current.id);
      setReceipt(record);
      clearCart();
      orderConfirm.current.close();
      request.current = null;
    } catch (error) { setStatus(error.message); }
    finally { setBusy(false); }
  };
  return (
    <section className="section shell cart-page">
      <Link to="/menu" className="text-link back-link"><FiArrowLeft /> Back to menu</Link>
      <div className="section-heading cart-heading"><div><h1>Your basket.</h1><p>Review your burgers before you place a local demo order.</p></div><span className="basket-count"><FiShoppingBag /> {totalQuantity} {totalQuantity === 1 ? "item" : "items"}</span></div>
      {receipt && cartItems.length === 0 ? (
        <div className="empty-cart receipt">
          <div className="cart-state-icon"><FiCheckCircle /></div><h2>Local order saved.</h2>
          <div className="receipt-details"><div><span>Reference</span><strong>#{receipt.id.slice(0,8)}</strong></div><div><span>Total</span><strong>{money(receipt.total)}</strong></div></div>
          <p>No payment was collected and no order was sent to a restaurant.</p><Link to="/menu" className="button primary">Back to menu <FiArrowRight /></Link>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="empty-cart"><div className="cart-state-icon"><FiShoppingBag /></div><h2>Your basket is empty.</h2><p>Find your favorite burger on the menu and add it here.</p><Link to="/menu" className="button primary">Explore the menu <FiArrowRight /></Link></div>
      ) : (
        <fieldset disabled={busy} className="cart-layout">
          <div className="cart-list">
            <div className="cart-list-heading"><h2>Your items</h2><button className="text-link clear-button" onClick={() => confirm.current.showModal()}><FiTrash2 /> Clear basket</button></div>
            {cartItems.map(item => <CartItem key={item.id} item={item} />)}
            <Link to="/menu" className="text-link cart-shop-link"><FiArrowLeft /> Add more burgers</Link>
          </div>
          <aside className="order-summary">
            <h2>Order summary</h2>
            <div className="summary-line"><span>Burgers ({totalQuantity})</span><span>{money(totalPrice)}</span></div>
            <div className="summary-total"><span>Total</span><strong>{money(totalPrice)}</strong></div>
            <button className="button primary" onClick={openReview}>Review local order <FiArrowRight /></button>
            <div className="cart-demo-note"><FiShoppingBag aria-hidden="true" /><p>Local demo order. No payment, delivery or restaurant notification.</p></div>
          </aside>
          <div className="cart-mobile-checkout"><div><span>Total · {totalQuantity} {totalQuantity === 1 ? "item" : "items"}</span><strong>{money(totalPrice)}</strong></div><button className="button primary" onClick={openReview}>Review local order <FiArrowRight /></button></div>
        </fieldset>
      )}
      <dialog ref={confirm} className="confirm-dialog" aria-labelledby="confirm-title">
        <h2 id="confirm-title">Clear your basket?</h2><p>Remove all burgers from your basket?</p><div><button className="button secondary" onClick={() => confirm.current.close()}>Cancel</button><button className="button primary" onClick={() => { clearCart(); confirm.current.close(); }}>Yes, clear</button></div>
      </dialog>
      <dialog ref={orderConfirm} className="confirm-dialog order-review" aria-labelledby="order-title" onCancel={e => { if (busy) e.preventDefault(); }}>
        <div className="review-heading"><h2 id="order-title">Review local order</h2><button className="icon-button" aria-label="Close order review" disabled={busy} onClick={() => orderConfirm.current.close()}><FiX /></button></div>
        <p>Check your selection before saving the demo order.</p>
        <ul className="review-order-items">{cartItems.map(item => <li key={item.id}><img src={item.image} alt="" /><span><strong>{item.name}</strong><small>Qty {item.quantity} · {money(item.price)} each</small></span><b>{money(item.price*item.quantity)}</b></li>)}</ul>
        <div className="review-order-total"><span>Total ({totalQuantity} {totalQuantity === 1 ? "item" : "items"})</span><strong>{money(totalPrice)}</strong></div>
        <p className="prototype-note">Saved on this computer only. No payment or delivery will occur.</p>
        {status && <p role="alert" className="form-status form-error">{status}</p>}
        <div className="review-actions"><button className="button secondary" autoFocus disabled={busy} onClick={() => orderConfirm.current.close()}>Cancel</button><button className="button primary" disabled={busy} onClick={placeOrder}>{busy ? "Saving…" : "Save demo order"} <FiArrowRight /></button></div>
      </dialog>
    </section>
  );
};
export default CartPage;

