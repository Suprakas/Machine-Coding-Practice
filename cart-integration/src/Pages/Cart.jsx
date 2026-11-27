import { useCart } from "../Context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();
  return (
    <div>
      <h1>Cart</h1>
      {cart.length === 0 && <p>Your cart is empty.</p>}
      {cart.map((product) => {
        return (
          <div key={product.id}>
            <p>Title: {product.title}</p>
            <p>Price: {product.price}</p>

            <button onClick={() => removeFromCart(product.id)}>Delete</button>
          </div>
        );
      })}
    </div>
  );
}
