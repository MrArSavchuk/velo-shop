import { useSelector } from "react-redux";
import Header from "./components/Header";
import Filters from "./components/Filters";
import Catalog from "./components/Catalog";
import CartDrawer from "./components/CartDrawer";
import { selectCartOpen } from "./redux/uiSlice";

export default function App() {
  const cartOpen = useSelector(selectCartOpen);
  return (
    <div className="container">
      <Header />
      <main className="page">
        <aside className="sidebar">
          <Filters />
        </aside>
        <section className="content">
          <Catalog />
        </section>
      </main>
      <CartDrawer open={cartOpen} />
    </div>
  );
}
