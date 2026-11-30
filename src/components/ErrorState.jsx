
import React from "react";

function ErrorState({ error, onRetry, title = "Something went wrong" }) {
  return (
    <div
      className="rounded-xl border border-[#E9D8C5] bg-[#FFFCF8] px-6 py-14 text-center"
      role="alert"
    >
      <div className="mb-5 text-4xl text-[#8B6246]">
        <i className="fas fa-exclamation-triangle"></i>
      </div>

      <h2 className="mb-3 text-xl font-bold text-[#493326]">
        {title}
      </h2>

      <p className="mb-6 text-sm leading-6 text-[#8A7768]">
        {error?.message ||
          "We couldn't load the products. Please check your internet connection."}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg bg-[#8B6246] px-5 py-3 font-semibold text-white transition hover:bg-[#694832]"
        >
          <i className="fas fa-redo mr-2"></i>
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorState;
