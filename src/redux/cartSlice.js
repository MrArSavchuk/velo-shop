import { createSlice, createSelector } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: { items: {} },
    reducers: {
        addToCart(state, { payload }) {
            const { id, price, name, img } = payload;
            if (!state.items[id]) state.items[id] = { id, qty: 1, price, name, img };
            else state.items[id].qty += 1;
        },
        removeFromCart(state, { payload: id }) { delete state.items[id]; },
        decQty(state, { payload: id }) { const it = state.items[id]; if (it) it.qty = Math.max(1, it.qty - 1); },
        incQty(state, { payload: id }) { const it = state.items[id]; if (it) it.qty += 1; },
        clearCart(state) { state.items = {}; },
    },
});

export const { addToCart, removeFromCart, decQty, incQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

const selectCart = (s) => s.cart.items;
export const selectCartItems = selectCart;
export const selectCartCount = createSelector([selectCart], (items) =>
    Object.values(items).reduce((a, it) => a + it.qty, 0)
);
export const selectCartTotal = createSelector([selectCart], (items) =>
    Object.values(items).reduce((a, it) => a + it.qty * it.price, 0)
);
