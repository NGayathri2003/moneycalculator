import React, { useEffect, useState } from "react";

function App() {
  const [challenge, setChallenge] = useState(null);
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5000/challenge")
      .then((res) => res.json())
      .then((data) => setChallenge(data));
  }, []);

  const addToCart = (item) => {
    setCart([...cart, item]);
    setTotal(total + item.price);
  };

  return (
    <div className="container">
      <h1>🛒 Virtual Money Store</h1>
      {challenge && (
        <>
          <h2>Budget: ₹{challenge.budget}</h2>
          <div className="items">
            {challenge.items.map((item, idx) => (
              <button
                key={idx}
                onClick={() => addToCart(item)}
                className="item-btn"
              >
                {item.name} - ₹{item.price}
              </button>
            ))}
          </div>
          <div className="cart">
            <h3>Cart Total: ₹{total}</h3>
            {total < challenge.budget ? (
              <p className="success">✅ Within Budget!</p>
            ) : (
              <p className="error">❌ Over Budget!</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
