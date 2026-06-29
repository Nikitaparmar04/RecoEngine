import React from "react";

const ProductCard = ({ product, isRecommended = false }) => {
  if (!product) return null;

  const { name, category, price, description, image } = product;

  return (
    <div className="product-card-wrapper h-100">
      <div className={`custom-card d-flex flex-column ${isRecommended ? "ai-recommended-card" : ""}`}>
        {/* Product Image Container */}
        <div className="img-container p-4 d-flex align-items-center justify-content-center" style={{ height: "220px" }}>
          {isRecommended && (
            <div className="position-absolute top-0 end-0 m-3 z-3">
              <span className="ai-badge">✨ AI Recommended</span>
            </div>
          )}
          <img
            src={image}
            alt={name}
            className="img-fluid"
            style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
          />
        </div>

        {/* Product Details */}
        <div className="card-body p-4 d-flex flex-column">
          <div className="mb-2">
            <span className="category-badge">{category}</span>
          </div>
          <h5 className="card-title text-white fw-bold mb-2">{name}</h5>
          <p className="card-text text-secondary flex-grow-1 fs-6" style={{ lineBreak: "anywhere" }}>{description}</p>
          
          <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top border-secondary border-opacity-25">
            <span className="product-price">${price.toFixed(2)}</span>
            <button className="btn btn-outline-custom btn-sm rounded-pill px-3">
              View Specs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
