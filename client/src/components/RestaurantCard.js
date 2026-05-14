import React from "react";
import { useNavigate } from "react-router-dom";

export default function RestaurantCard({ restaurant }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      className="bg-white rounded-2xl shadow-md hover:shadow-lg transition cursor-pointer overflow-hidden"
    >
      {/* ✅ Restaurant Image */}
      <img
        src={restaurant.image_url || "/default-restaurant.jpg"}
        alt={restaurant.name}
        className="h-48 w-full object-cover"
      />

      {/* ✅ Restaurant Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {restaurant.name}
        </h3>
        <p className="text-gray-500 text-sm truncate">
          {restaurant.location || "No location info"}
        </p>

        <div className="flex justify-between items-center mt-2 text-sm">
          <span className="text-amber-600 font-medium">
            ⭐ {restaurant.rating || "4.3"}
          </span>
          <span className="text-gray-600">{restaurant.cuisine || "Various"}</span>
        </div>
      </div>
    </div>
  );
}
