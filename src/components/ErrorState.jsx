
import React from "react";

function ErrorState({ error, onRetry, title = "Something went wrong" }) {
  return (
    <div className="error-state" role="alert">

      <div className="error-icon">
        <i className="fas fa-exclamation-triangle"></i>
      </div>

      <h2>{title}</h2>

      <p>
        {error?.message ||
          "We couldn't load the products. Please check your internet connection."}
      </p>

      {onRetry && (
        <button
          type="button"
          className="retry-button"
          onClick={onRetry}
        >
          <i className="fas fa-redo"></i>
          Try again
        </button>
      )}

    </div>
  );
}

export default ErrorState;
