// ShoppingCartPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./ShoppingCartPage.css";

function ShoppingCartPage({ cart, setCart }) {
  // Helpers to calculate totals
  const cartEntries = Object.values(cart); // each { plant, qty }
  const totalItems = cartEntries.reduce((sum, e) => sum + e.qty, 0);
  const totalCost = cartEntries.reduce(
    (sum, e) => sum + e.qty * e.plant.price,
    0
  );

  const increaseQty = (plantId) => {
    setCart((prev) => {
      const entry = prev[plantId];
      if (!entry) return prev;
      return {
        ...prev,
        [plantId]: { ...entry, qty: entry.qty + 1 },
      };
    });
  };

  const decreaseQty = (plantId) => {
    setCart((prev) => {
      const entry = prev[plantId];
      if (!entry) return prev;
      const newQty = entry.qty - 1;
      if (newQty <= 0) {
        // remove entirely
        const { [plantId]: _, ...rest } = prev;
        return rest;
      }
      return {
        ...prev,
        [plantId]: { ...entry, qty: newQty },
      };
    });
  };

  const deleteItem = (plantId) => {
    setCart((prev) => {
      const { [plantId]: _, ...rest } = prev;
      return rest;
    });
  };

  const handleCheckout = () => {
    // For now, just show a message
    alert("Checkout coming soon!");
  };

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {/* total number of plants in cart */}
      <div className="cart-summary">
        <p>Total items: {totalItems}</p>
        <p>Total cost: ${totalCost.toFixed(2)}</p>
      </div>

      {cartEntries.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cartEntries.map(({ plant, qty }) => (
            <div key={plant.id} className="cart-item">
              <img src={plant.image} alt={plant.name} />
              <div className="item-details">
                <h3>{plant.name}</h3>
                <p>Unit price: ${plant.price}</p>
                <p>Quantity: {qty}</p>
                <div className="qty-controls">
                  <button
                    onClick={() => decreaseQty(plant.id)}
                    className="qty-btn"
                  >
                    −
                  </button>
                  <button
                    onClick={() => increaseQty(plant.id)}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => deleteItem(plant.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* actions */}
      <div className="cart-actions">
        <button onClick={handleCheckout} className="checkout-btn">
          Checkout
        </button>

        {/* continue shopping link */}
        <Link to="/productlistpage" className="continue-shopping-btn">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}

export default ShoppingCartPage;
