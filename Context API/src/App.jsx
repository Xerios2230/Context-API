import { useState } from "react";
import { products } from "./data/products.js";
import { useCart } from "./context/CartContext.jsx";

function Header({ setPage }) {
  const { cartItems } = useCart();

  return (
    <header>
      <h1>Магазин</h1>
      <button onClick={() => setPage("products")}>Товари</button>
      <button onClick={() => setPage("cart")}>
        Корзина: {cartItems.length}
      </button>
    </header>
  );
}

function Products() {
  const { addToCart, removeFromCart } = useCart();

  return (
    <div>
      <h2>Товари</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name}
            <button onClick={() => addToCart(product)}>Додати</button>
            <button onClick={() => removeFromCart(product.id)}>Видалити</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Cart() {
  const { cartItems, removeFromCart } = useCart();

  return (
    <div>
      <h2>Корзина</h2>
      {cartItems.length === 0 ? (
        <p>Корзина порожня</p>
      ) : (
        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>
              {item.name}
              <button onClick={() => removeFromCart(item.id)}>Видалити</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("products");

  return (
    <div>
      <Header setPage={setPage} />
      {page === "products" ? <Products /> : <Cart />}
    </div>
  );
}
