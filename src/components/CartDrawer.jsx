import { useDispatch, useSelector } from "react-redux";
import {
    selectCartItems, selectCartTotal, incQty, decQty, removeFromCart, clearCart
} from "../redux/cartSlice";
import { closeCart } from "../redux/uiSlice";

export default function CartDrawer({ open }) {
    const items = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const d = useDispatch();
    const list = Object.values(items);

    return (
        <div className={`drawer ${open ? "open" : ""}`} role="dialog" aria-modal>
            <div className="drawer-header">
                <h3>Your Cart</h3>
                <button className="icon-btn" onClick={() => d(closeCart())}>✕</button>
            </div>
            <div className="drawer-body">
                {list.length === 0 ? (
                    <p className="muted">Cart is empty.</p>
                ) : (
                    list.map((it) => (
                        <div key={it.id} className="cart-row">
                            <img src={it.img} alt={it.name} />
                            <div className="cart-col">
                                <strong>{it.name}</strong>
                                <span className="muted">${it.price}</span>
                                <div className="qty">
                                    <button onClick={() => d(decQty(it.id))}>-</button>
                                    <span>{it.qty}</span>
                                    <button onClick={() => d(incQty(it.id))}>+</button>
                                </div>
                            </div>
                            <div className="cart-actions">
                                <button className="link danger" onClick={() => d(removeFromCart(it.id))}>Remove</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
            <div className="drawer-footer">
                <div className="row-between">
                    <strong>Total</strong>
                    <strong>${total}</strong>
                </div>
                <button className="btn danger ghost" onClick={() => d(clearCart())}>Clear</button>
                <button className="btn primary" disabled={list.length === 0}>Checkout</button>
            </div>
        </div>
    );
}
