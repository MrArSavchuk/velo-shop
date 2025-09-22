import { configureStore } from "@reduxjs/toolkit";
import bikesReducer, { setFavorites } from "./bikesSlice";
import cartReducer from "./cartSlice";
import uiReducer from "./uiSlice";

const loadLegacy = () => {
    try {
        const raw = localStorage.getItem("appState");
        if (!raw) return { cart: undefined, favorites: undefined };
        const parsed = JSON.parse(raw);
        return {
            cart: parsed?.cart,
            favorites: parsed?.bikes?.favorites || [],
        };
    } catch {
        return { cart: undefined, favorites: undefined };
    }
};

const loadState = () => {
    try {
        const rawCart = localStorage.getItem("cartState");
        const rawFavs = localStorage.getItem("favoritesState");
        return {
            cart: rawCart ? JSON.parse(rawCart) : undefined,
            favorites: rawFavs ? JSON.parse(rawFavs) : undefined,
        };
    } catch {
        return { cart: undefined, favorites: undefined };
    }
};

const legacy = loadLegacy();
const current = loadState();

export const store = configureStore({
    reducer: { bikes: bikesReducer, cart: cartReducer, ui: uiReducer },
    preloadedState: {
        cart: current.cart ?? legacy.cart ?? undefined,
    },
});

const initialFavs = current.favorites ?? legacy.favorites ?? [];
if (initialFavs?.length) store.dispatch(setFavorites(initialFavs));

store.subscribe(() => {
    try {
        const s = store.getState();
        localStorage.setItem("cartState", JSON.stringify(s.cart));
        localStorage.setItem("favoritesState", JSON.stringify(s.bikes.favorites));
    } catch { }
});

try { localStorage.removeItem("appState"); } catch { }
