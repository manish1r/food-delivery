import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/apiClient";
import ReviewCard from "../components/ReviewCard";
import "../styles/style.css";

function RestaurantDetails() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");

  // Fetch restaurant details, menu, and reviews
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [res, menuRes, reviewRes] = await Promise.all([
          api.get(`/restaurants/${id}`),
          api.get(`/menu/${id}`),
          api.get(`/reviews/${id}`),
        ]);
        setRestaurant(res.data);
        setMenu(menuRes.data);
        setReviews(reviewRes.data);
      } catch (err) {
        console.error(err);
        setMessage("⚠️ Failed to load restaurant data.");
      }
    };
    fetchData();
  }, [id]);

  // Add to cart
  const addToCart = (item) => {
    const existing = cart.find((c) => c.id === item.id);
    if (existing) {
      setCart(cart.map((c) => 
        c.id === item.id ? { ...c, qty: c.qty + 1 } : c
      ));
    } else {
      setCart([
        ...cart,
        { 
          id: item.id,
          restaurant_id: item.restaurant_id,
          item_name: item.item_name, // ✅ use correct field
          price: item.price,
          image_url: item.image_url, // ✅ save image
          qty: 1
        }
      ]);
    }
    setMessage(`✅ Added ${item.item_name} to cart`);
    setTimeout(() => setMessage(""), 2000);
  };


  // Remove from cart
  const removeFromCart = (itemId) => {
    setCart(cart.filter((c) => c.id !== itemId));
  };

  // Place order
  const placeOrder = async () => {
    try {
      if (cart.length === 0) {
        setMessage("🛒 Your cart is empty!");
        return;
      }

      const user_id = localStorage.getItem("user_id");
      if (!user_id) {
        setMessage("⚠️ Please log in to place an order.");
        return;
      }

      const orderItems = cart.map((c) => ({
        item_id: c.id,
        quantity: c.qty,
        price: c.price,
      }));

      const totalAmount = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

      await api.post("/orders", {
        user_id,
        restaurant_id: id,
        items: orderItems,
        total_amount: totalAmount,
      });

      setMessage("✅ Order placed successfully!");
      setCart([]);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to place order.");
    }
  };

  // Add new review
  const submitReview = async () => {
    try {
      const user_id = localStorage.getItem("user_id");
      if (!user_id) {
        setMessage("⚠️ Please log in to add a review.");
        return;
      }

      if (!newReview.trim()) {
        setMessage("✏️ Please write something before submitting.");
        return;
      }
      console.log("Adding review Uid:",user_id," rid:",id," rating:",rating," commnet:",newReview);
      const res = await api.post("/reviews", {
        restaurant_id: id,
        user_id,
        rating,
        comment: newReview,
      });

      // ✅ Update review list instantly
      setReviews((prev) => [res.data, ...prev]);
      setNewReview("");
      setRating(5);
      setMessage("✅ Review added successfully!");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to post review.");
    }
  };

  if (!restaurant) return <div className="loader">Loading restaurant details...</div>;
  return (
    <div className="details-container">
      <h1 className="details-title">{restaurant.name}</h1>
      <p className="details-location">{restaurant.location}</p>

      {/* 🍴 MENU SECTION */}
      <div className="menu-grid">
        {menu.map((item) => (
          <div className="menu-card" key={item.id}>
            <img
              src={item.image_url || "https://via.placeholder.com/200"}
              alt={item.name}
              className="menu-img"
            />
            <div className="menu-info">
              {/* ✅ Item name first */}
              <h3 className="text-gray-500 text-sm mt-1">{item.item_name}</h3>
              <p className="text-gray-500 text-sm mt-1">
                {item.description || "Delicious and freshly prepared!"}
              </p>
              {/* ✅ Price & button */}
              <div className="flex justify-between items-center mt-3">
                <span className="text-amber-700 font-medium">₹{item.price}</span>
                <br></br>
                <button
                  className="add-btn hover:bg-amber-600"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🛒 CART SECTION */}
      <div className="cart-section">
        <h2>🛒 Your Cart</h2>
        {cart.length === 0 ? (
          <p>No items added yet.</p>
        ) : (
          <>
            {cart.map((c) => (
              <div key={c.id} className="cart-item">
                <span> <img src={c.image_url}alt={c.name}style={{width: "100px",height: "100px",borderRadius: "10px",objectFit: "cover",marginRight: "15px",}}/></span>
                <span>{c.item_name}</span>
                <span>
                  ₹{c.price} × {c.qty}
                </span>
                <button className="remove-btn" onClick={() => removeFromCart(c.id)}>
                  ❌
                </button>
              </div>
            ))}
            <h3 className="cart-total">
              Total: ₹
              {cart.reduce((sum, i) => sum + i.price * i.qty, 0).toFixed(2)}
            </h3>
            <button className="order-btn" onClick={placeOrder}>
              Place Order
            </button>
          </>
        )}
      </div>

      {/* 💬 REVIEWS SECTION */}
      <div className="reviews-section">
        <h2>💬 Customer Reviews</h2>

        {reviews.length === 0 ? (
          <p>No reviews yet. Be the first to write one!</p>
        ) : (
          <div className="reviews-grid">
            {reviews.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        )}

        {/* ✍️ ADD REVIEW FORM */}
        <div className="review-form">
          <h3>Add Your Review</h3>
          <textarea
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            placeholder="Write your experience..."
          ></textarea>

          <div className="rating-select">
            <label>Rating:</label>
            <select value={rating} onChange={(e) => setRating(e.target.value)}>
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} ⭐
                </option>
              ))}
            </select>
          </div>

          <button className="submit-review-btn" onClick={submitReview}>
            Submit Review
          </button>
        </div>
      </div>

      {message && <p className="status-msg">{message}</p>}
    </div>
  );
}

export default RestaurantDetails;
