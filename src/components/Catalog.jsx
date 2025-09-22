import { useSelector } from "react-redux";
import { selectFilteredBikes } from "../redux/bikesSlice";
import BikeCard from "./BikeCard";

export default function Catalog() {
    const bikes = useSelector(selectFilteredBikes);
    if (!bikes.length) return <p className="muted">No bikes match filters.</p>;
    return (
        <div className="grid-3">
            {bikes.map((b) => <BikeCard key={b.id} bike={b} />)}
        </div>
    );
}
