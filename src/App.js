import React, { useState } from "react";
import Header from "./components/Header";
import Menu from "./components/Menu";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const addToCart = (item) => {
    setCart([...cart, item]);
    setTotal(total + item.price);
  };

  const removeFromCart = (index) => {
    const item = cart[index];
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    setTotal(total - item.price);
  };

  return (
    <div>
      <Header />
      <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        <div style={{ flex: 2 }}>
          <Menu addToCart={addToCart} />
        </div>
        <div style={{ flex: 1 }}>
          <Cart cart={cart} removeFromCart={removeFromCart} total={total} />
        </div>
      </div>
    </div>
  );
}

export default App;



