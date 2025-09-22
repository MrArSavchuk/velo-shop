import { useDispatch, useSelector } from "react-redux";
import {
  setQuery, setPriceMin, setPriceMax, toggleOnlyFavs, resetFilters,
  setCategory, selectFilters, selectAvailableCategories
} from "../redux/bikesSlice";

export default function Filters() {
  const f = useSelector(selectFilters);
  const categories = useSelector(selectAvailableCategories);
  const d = useDispatch();

  return (
    <div className="card">
      <h3>Filters</h3>

      <label className="field">
        <span>Search</span>
        <input
          value={f.q}
          onChange={(e) => d(setQuery(e.target.value))}
          placeholder="name or model…"
        />
      </label>

      <label className="field">
        <span>Category</span>
        <select value={f.category} onChange={(e) => d(setCategory(e.target.value))}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>

      <div className="grid-2">
        <label className="field">
          <span>Min price</span>
          <input
            type="number"
            value={f.priceMin}
            onChange={(e) => d(setPriceMin(Number(e.target.value || 0)))}
          />
        </label>
        <label className="field">
          <span>Max price</span>
          <input
            type="number"
            value={f.priceMax}
            onChange={(e) => d(setPriceMax(Number(e.target.value || 0)))}
          />
        </label>
      </div>

      <label className="chk">
        <input
          type="checkbox"
          checked={f.onlyFavs}
          onChange={() => d(toggleOnlyFavs())}
        />
        <span>Only favorites</span>
      </label>

      <button className="btn ghost" onClick={() => d(resetFilters())}>
        Reset
      </button>
    </div>
  );
}
