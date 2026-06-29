import React from "react";

const SearchBar = ({ value = "", onChange, onGetRecommendations }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onGetRecommendations) {
      onGetRecommendations();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-100 mx-auto" style={{ maxWidth: "760px" }}>
      {/* Row 1: Input + Button together on md+, stacked on mobile */}
      <div className="search-container d-flex align-items-center shadow gap-2 flex-wrap flex-md-nowrap px-3 py-2">
        <span className="fs-5 text-secondary d-none d-md-inline">🔍</span>
        <input
          type="text"
          className="form-control search-input py-2 flex-grow-1"
          style={{ minWidth: 0, fontSize: "1rem" }}
          placeholder="e.g. 'laptop with long battery life under $1400'"
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
        />
        <button
          className="btn btn-gradient rounded-pill px-3 py-2 fw-semibold text-nowrap"
          style={{ fontSize: "0.9rem", whiteSpace: "nowrap", flexShrink: 0 }}
          type="submit"
        >
          ✨ Get Recommendations
        </button>
      </div>

      {/* Hint text */}
      <div className="text-center mt-3">
        <span className="text-secondary small">
          💡 Try: <em>"noise cancelling headphones"</em> or <em>"Samsung phone under $500"</em>
        </span>
      </div>
    </form>
  );
};

export default SearchBar;

