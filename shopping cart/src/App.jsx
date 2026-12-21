import { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Headphones", price: 1500 },
  { id: 2, name: "Keyboard", price: 1200 },
  { id: 3, name: "Mouse", price: 600 },
  { id: 4, name: "Monitor", price: 8500 },
];

function App() {
  const [cart, setCart] = useState([]);

  // Add product to cart
  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existingProduct = prev.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return prev.map((item) => {
          if (item.id === product.id) {
            return {
              ...item,
              quantity: item.quantity + 1,
            };
          }

          return item;
        });
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  // Increase quantity
  const handleIncrease = (id) => {
    setCart((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }

        return item;
      });
    });
  };

  // Decrease quantity and remove zero-quantity items
  const handleDecrease = (id) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === id) {
            return {
              ...item,
              quantity: item.quantity - 1,
            };
          }

          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  // Remove product
  const handleRemove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Clear cart
  const handleClearCart = () => {
    setCart([]);
  };

  // Derived values
  const totalItems = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  return (
    <div className="container">
      <h3>Shopping Cart</h3>

      <div className="product-list">
        <h4>Products</h4>

        {products.map((product) => {
          return (
            <div key={product.id} className="product-item">
              <p>{product.name}</p>
              <p>₹{product.price}</p>

              <button onClick={() => handleAddToCart(product)}>
                Add to Cart
              </button>
            </div>
          );
        })}
      </div>

      <div className="cart">
        <h4>Your Cart ({totalItems})</h4>

        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          cart.map((item) => {
            return (
              <div key={item.id} className="cart-item">
                <p>{item.name}</p>
                <p>Price: ₹{item.price}</p>

                <div className="quantity-controls">
                  <button onClick={() => handleDecrease(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => handleIncrease(item.id)}>
                    +
                  </button>
                </div>

                <p>Subtotal: ₹{item.price * item.quantity}</p>

                <button onClick={() => handleRemove(item.id)}>
                  Remove
                </button>
              </div>
            );
          })
        )}

        <h4>Total Items: {totalItems}</h4>
        <h4>Total Price: ₹{totalPrice}</h4>

        <button
          onClick={handleClearCart}
          disabled={cart.length === 0}
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
}

export default App;