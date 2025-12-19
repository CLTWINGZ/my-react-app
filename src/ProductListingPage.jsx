// ProductListingPage.jsx
import React, { useState } from "react";
import { plants } from "./plants";
import "./ProductListingPage.css";

function ProductListingPage({ cart, setCart }) {
  // Track which buttons are disabled, if you want per-item disable after first click
  // But since we now allow increment in cart page, we might not strictly disable here.
  // If you still want to disable once added, keep this state; else remove.
  const [disabledButtons, setDisabledButtons] = useState([]);

  const handleAddToCart = (plant) => {
    setCart((prev) => {
      const prevEntry = prev[plant.id];
      const newQty = prevEntry ? prevEntry.qty + 1 : 1;
      return {
        ...prev,
        [plant.id]: { plant, qty: newQty },
      };
    });

    // optional: disable after first add
    setDisabledButtons((prev) =>
      prev.includes(plant.id) ? prev : [...prev, plant.id]
    );
  };

  const categories = [...new Set(plants.map((p) => p.category))];

  return (
    <div className="product-page">
      {categories.map((category) => (
        <div key={category} className="category-section">
          <h2>{category}</h2>
          <div className="plants-grid">
            {plants
              .filter((p) => p.category === category)
              .map((plant) => (
                <div key={plant.id} className="plant-card">
                  <img src={plant.image} alt={plant.name} />
                  <h3>{plant.name}</h3>
                  <p>${plant.price}</p>
                  <button
                    onClick={() => handleAddToCart(plant)}
                    disabled={disabledButtons.includes(plant.id)}
                  >
                    {disabledButtons.includes(plant.id) ? "Added" : "Add to Cart"}
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductListingPage;
