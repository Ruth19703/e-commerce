
import React from "react";

function EmptyState({
  title = "No products found",
  message = "We couldn't find any products to display.",
  onReset,
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <i className="fas fa-box-open"></i>
      </div>

      <h2>{title}</h2>

      <p>{message}</p>

      {onReset && (
        <button
          type="button"
          className="reset-button"
          onClick={onReset}
        >
          View all products
        </button>
      )}
    </div>
  );
}

export default EmptyState;
