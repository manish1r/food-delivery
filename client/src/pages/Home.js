// import React, { useEffect, useState } from "react";
// import { api } from "../api/apiClient"; // ✅ use named import
// import { Link } from "react-router-dom";

// export default function Home() {
//   const [restaurants, setRestaurants] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await api("/restaurants"); // ✅ works with fetch-based client
//         setRestaurants(res);
//       } catch (err) {
//         console.error("Error fetching restaurants:", err);
//       }
//     };
//     fetchData();
//   }, []);

//   return (
//     <div className="container">
//       <h1>Popular Restaurants</h1>
//       <div className="restaurant-grid">
//         {restaurants.map((r) => (
//           <Link key={r.id} to={`/restaurant/${r.id}`} className="card">
//             <h3>{r.name}</h3>
//             <p>{r.location}</p>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import api from "../api/apiClient";
import { Link } from "react-router-dom";
import "../styles/style.css";

function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await api.get("/restaurants");
        setRestaurants(res.data);
      } catch (err) {
        setError("⚠️ Failed to load restaurants. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  if (loading) return <div className="loader">Loading restaurants...</div>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="home-container">
      <h1 className="home-title">🍴 Explore Top Restaurants</h1>
      <div className="restaurant-grid">
        {restaurants.map((r) => (
          <div className="restaurant-card" key={r.id}>
            <img
              src={r.image_url || "https://via.placeholder.com/300x200"}
              alt={r.name}
              className="restaurant-img"
            />
            <div className="restaurant-info">
              <h2>{r.name}</h2>
              <Link to={`/restaurant/${r.id}`} className="view-btn">
                View Menu →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
