// import React, { useEffect, useState } from "react";
// import api from "../api/apiClient";
// import "../styles/style.css";

// function Orders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const user_id = localStorage.getItem("user_id");
//         console.log("User ID:", user_id);

//         const res = await api.get(`/orders/user/${user_id}`);
//         console.log("Orders response:", res.data);

//         let orderData = res.data;
//         if (Array.isArray(orderData)) {
//           setOrders(orderData);
//         } else if (orderData?.orders && Array.isArray(orderData.orders)) {
//           setOrders(orderData.orders);
//         } else if (orderData) {
//           setOrders([orderData]);
//         } else {
//           setOrders([]);
//         }
//       } catch (err) {
//         console.error("Error fetching orders:", err);
//         setError("⚠️ Failed to load your orders.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrders();
//   }, []);

//   // 🟥 Cancel Order function
//   const cancelOrder = async (id) => {
//     if (!window.confirm("Are you sure you want to cancel this order?")) return;

//     try {
//       await api.put(`/orders/${id}`, { status: "Cancelled" });
//       setOrders((prev) =>
//         prev.map((o) =>
//           o.id === id ? { ...o, status: "Cancelled" } : o
//         )
//       );
//       setMessage("❌ Order cancelled successfully!");
//       setTimeout(() => setMessage(""), 3000);
//     } catch (err) {
//       console.error("Cancel failed:", err);
//       setMessage("⚠️ Failed to cancel order. Try again later.");
//     }
//   };

//   if (loading) return <div className="loader">Loading your orders...</div>;
//   if (error) return <p className="error">{error}</p>;

//   return (
//     <div className="orders-container">
//       <h1 className="orders-title">📦 My Orders</h1>

//       {message && <p className="status-msg">{message}</p>}

//       {orders.length === 0 ? (
//         <p className="no-orders">You haven’t placed any orders yet.</p>
//       ) : (
//         <div className="orders-list">
//           {orders.map((order) => (
//             <div
//               key={order.id || order.order_id}
//               className={`order-card ${
//                 order.status?.toLowerCase() === "pending"
//                   ? "pending"
//                   : order.status?.toLowerCase() === "cancelled"
//                   ? "cancelled"
//                   : "completed"
//               }`}
//             >
//               <div className="order-header">
//                 <span className="status">{order.status || "Unknown"}</span>
//               </div>

//               <p>
//                 <strong>Restaurant:</strong>{" "}
//                 {order.restaurant_name || order.restaurant_id}
//               </p>
//               <p>
//                 <strong>Date:</strong>{" "}
//                 {new Date(order.created_at || order.date).toLocaleString()}
//               </p>
//               <p>
//                 <strong>Total:</strong> ₹{order.total_amount || order.total}
//               </p>

//               {/* 🟡 Show Cancel Button only for pending orders */}
//               {order.status?.toLowerCase() === "pending" && (
//                 <button
//                   className="cancel-btn"
//                   onClick={() => cancelOrder(order.id)}
//                 >
//                   Cancel Order
//                 </button>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Orders;
import React, { useEffect, useState } from "react";
import api from "../api/apiClient";
import "../styles/style.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const user_id = localStorage.getItem("user_id");
        const res = await api.get(`/orders/user/${user_id}`);
        console.log("Fetching orders uid:",user_id," res:",res);
        const orderData = Array.isArray(res.data) ? res.data : [res.data];
        setOrders(orderData);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setError("⚠️ Failed to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const cancelOrder = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    try {
      await api.put(`/orders/${id}`, { status: "Cancelled" });
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: "Cancelled" } : o))
      );
      setMessage("❌ Order cancelled successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Cancel failed:", err);
      setMessage("⚠️ Failed to cancel order. Try again later.");
    }
  };

  if (loading) return <div className="loader">Loading your orders...</div>;
  if (error) return <p className="error">{error}</p>;
  console.log("Orders:",orders);
  return (
  <div className="orders-container">
    <h1 className="orders-title">📦 My Orders</h1>

    {message && <p className="status-msg">{message}</p>}

    {orders.length === 0 ? (
      <p className="no-orders">You haven’t placed any orders yet.</p>
    ) : (
      <div className="orders-list">
        {orders.map((order) => (
          <div
            key={order.id}
            className={`order-card ${
              order.status?.toLowerCase() === "pending"
                ? "pending"
                : order.status?.toLowerCase() === "cancelled"
                ? "cancelled"
                : "completed"
            }`}
          >
            <div className="order-header">
              <span className="status">{order.status || "Unknown"}</span>
            </div>

            <p>
              <strong>Restaurant:</strong> {order.restaurant_name || "N/A"}
            </p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(order.created_at).toLocaleString()}
            </p>
            <p>
              <strong>Total:</strong> ₹{order.total_amount}
            </p>

            {/* 🟢 Ordered items list */}
            {order.items && order.items.length > 0 && (
              <div className="ordered-items">
                <h4>🧾 Items:</h4>
                <div className="item-list">
                  {order.items.map((item) => (
                    <div key={item.item_id} className="item">
                      <img
                        src={item.image_url}
                        alt={item.item_name}
                        className="item-img"
                      />
                      <div className="item-info">
                        <p className="item-name">{item.item_name}</p>
                        <p className="item-price">₹{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {order.status?.toLowerCase() === "pending" && (
              <button
                className="cancel-btn"
                onClick={() => cancelOrder(order.id)}
              >
                Cancel Order
              </button>
            )}
          </div>
        ))}
      </div>
    )}
  </div>
);

}

export default Orders;
