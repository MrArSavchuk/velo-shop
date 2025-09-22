import { useSelector, useDispatch } from "react-redux";
import { selectCartCount } from "../redux/cartSlice";
import { toggleCart } from "../redux/uiSlice";

export default function Header() {
    const count = useSelector(selectCartCount);
    const dispatch = useDispatch();
    return (
        <header className="header">
            <h1 className="brand">VeloShop</h1>
            <button className="btn" onClick={() => dispatch(toggleCart())}>
                Cart <span className="badge">{count}</span>
            </button>
        </header>
    );
}
