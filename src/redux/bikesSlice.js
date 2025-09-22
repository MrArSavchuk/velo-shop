import { createSlice, createSelector } from "@reduxjs/toolkit";
import { bikes as seed } from "../data/dataCycle";

const initialState = {
    items: seed,
    favorites: [],
    filters: {
        q: "",
        priceMin: 499,
        priceMax: 2100,
        onlyFavs: false,
        category: "All",
    },
};

const bikesSlice = createSlice({
    name: "bikes",
    initialState,
    reducers: {
        setQuery(state, { payload }) { state.filters.q = payload; },
        setPriceMin(state, { payload }) { state.filters.priceMin = payload; },
        setPriceMax(state, { payload }) { state.filters.priceMax = payload; },
        toggleOnlyFavs(state) { state.filters.onlyFavs = !state.filters.onlyFavs; },
        setCategory(state, { payload }) { state.filters.category = payload; },
        toggleFavorite(state, { payload: id }) {
            const i = state.favorites.indexOf(id);
            if (i === -1) state.favorites.push(id);
            else state.favorites.splice(i, 1);
        },
        setFavorites(state, { payload }) { state.favorites = Array.isArray(payload) ? payload : []; },
        resetFilters(state) { state.filters = { ...initialState.filters }; },
    },
});

export const {
    setQuery, setPriceMin, setPriceMax, toggleOnlyFavs, setCategory,
    toggleFavorite, resetFilters, setFavorites
} = bikesSlice.actions;

export default bikesSlice.reducer;

const selectBikesState = (s) => s.bikes;
export const selectFavorites = (s) => selectBikesState(s).favorites;
export const selectFilters = (s) => selectBikesState(s).filters;
export const selectAllBikes = (s) => selectBikesState(s).items;

export const selectAvailableCategories = createSelector([selectAllBikes], (items) => {
    const set = new Set(items.map(b => b.category).filter(Boolean));
    return ["All", ...Array.from(set).sort()];
});

export const selectFilteredBikes = createSelector(
    [selectAllBikes, selectFilters, selectFavorites],
    (items, f, favs) => {
        const q = f.q.trim().toLowerCase();
        return items.filter((b) => {
            const matchQ = !q || b.name.toLowerCase().includes(q) || b.model.toLowerCase().includes(q);
            const matchPrice = b.price >= f.priceMin && b.price <= f.priceMax;
            const matchFav = !f.onlyFavs || favs.includes(b.id);
            const matchCat = f.category === "All" || b.category === f.category;
            return matchQ && matchPrice && matchFav && matchCat;
        });
    }
);
