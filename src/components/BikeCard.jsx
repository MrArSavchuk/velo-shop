import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { toggleFavorite, selectFavorites } from "../redux/bikesSlice";

export default function BikeCard({ bike }) {
    const d = useDispatch();
    const favs = useSelector(selectFavorites);
    const isFav = favs.includes(bike.id);

    return (
        <article className="card">
            <img src={bike.img} alt={bike.name} className="card-img" />
            <div className="card-body">
                <div className="row-between">
                    <h4>{bike.name}</h4>
                    <button
                        className={`icon-btn ${isFav ? "is-fav" : ""}`}
                        title={isFav ? "Remove from favorites" : "Add to favorites"}
                        onClick={() => d(toggleFavorite(bike.id))}
                    >
                        ♥
                    </button>
                </div>
                <p className="muted">{bike.model} • {bike.category}</p>
                <div className="row-between">
                    <strong>${bike.price}</strong>
                    <button className="btn" onClick={() => d(addToCart(bike))}>Add to cart</button>
                </div>
            </div>
        </article>
    );
}
