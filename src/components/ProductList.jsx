import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products = [], isRecommended = false }) => {
  if (products.length === 0) {
    return null; // Empty state container will be rendered in App.jsx for a better dashboard placeholder layout
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
      {products.map((product) => (
        <div className="col" key={product.id}>
          <ProductCard product={product} isRecommended={isRecommended} />
        </div>
      ))}
    </div>
  );
};

export default ProductList;
