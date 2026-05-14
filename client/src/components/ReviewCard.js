import React from "react";

export default function ReviewCard({ review }) {
  // console.log("Reviews :",review);
  return (
    <div className="bg-white shadow-sm rounded-xl p-4 border border-gray-100">
      {/* ✅ Reviewer Name and Rating */}
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-semibold text-gray-800">
          {review.user_name || "Anonymous"}
        </h4>
        <span className="text-yellow-500 font-medium">
          ⭐ {review.rating || "5"}
        </span>
      </div>

      {/* ✅ Review Text */}
      <p className="text-gray-600 text-sm">
        {review.comment || "No review text provided."}
      </p>

      {/* ✅ Date (if available) */}
      {review.created_at && (
        <p className="text-xs text-gray-400 mt-2">
          {new Date(review.created_at).toLocaleDateString()}
        </p>
      )}
    </div>
  );
}
