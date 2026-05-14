import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import api from "../api/api";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    try {
      const user_id = 1; // Replace with logged-in user later
      const restaurant_id = cartItems[0]?.restaurant_id;
      await api.post("/orders", {
        user_id,
        restaurant_id,
        total_amount: totalAmount,
      });
      alert("✅ Order placed successfully!");
      clearCart();
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order!");
    }
  };

  if (cartItems.length === 0) return <h2>Your cart is empty 🛒</h2>;
  console.log("Cart Items:",cartItems);
  return (
    <div className="container">
      <h1>Your Cart</h1>
      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <img
            src={item.image_url}
            alt={item.item_name}
            className="cart-item-img"
          />
          <h3>{item.item_name}</h3>
          <p>Qty: {item.quantity}</p>
          <p>Price: ₹{item.price * item.quantity}</p>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      <h2>Total: ₹{totalAmount}</h2>
      <button className="order-btn" onClick={handlePlaceOrder}>
        Place Order
      </button>
    </div>
  );
}
