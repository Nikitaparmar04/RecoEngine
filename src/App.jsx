import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import ProductList from './components/ProductList';
import productsData from './data/products';
import getRecommendations from './services/gemini';

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(productsData);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAiMode, setIsAiMode] = useState(false);
  const [isOutOfScope, setIsOutOfScope] = useState(false);

  const handleGetRecommendations = async () => {
    if (!searchQuery.trim()) {
      setFilteredProducts(productsData);
      setIsAiMode(false);
      setIsOutOfScope(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setIsOutOfScope(false);
    setIsAiMode(true);

    try {
      const result = await getRecommendations(searchQuery, productsData);
      const { ids: recommendedIds, outOfScope } = result;

      setIsOutOfScope(outOfScope);

      if (recommendedIds && recommendedIds.length > 0) {
        // Map recommended IDs to product objects and filter out missing ones
        const matchedProducts = recommendedIds
          .map((id) => productsData.find((p) => p.id === Number(id)))
          .filter(Boolean);

        setFilteredProducts(matchedProducts);
      } else {
        setFilteredProducts([]);
      }
    } catch (err) {
      console.error("Gemini service error:", err);
      setError("We encountered an issue communicating with the AI. Please verify your API Key in the .env file.");
      setFilteredProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSearchQuery("");
    setFilteredProducts(productsData);
    setIsAiMode(false);
    setIsOutOfScope(false);
    setError(null);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Premium Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark custom-navbar sticky-top py-3">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#/">
            <span className="fs-3">🤖</span>
            <span className="text-gradient">AI Product Recommendation System</span>
          </a>
          <div className="d-flex gap-2">
            <span className="badge bg-secondary bg-opacity-25 border border-secondary text-secondary rounded-pill py-2 px-3">
              ⚡ Gemini Powered
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-section text-center py-5 my-4">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 px-3 py-2 rounded-pill mb-3">
                INTELLIGENT SHOPPING ASSISTANT
              </span>
              <h1 className="display-3 fw-extrabold text-white mb-3 tracking-tight">
                Find Your Perfect Product with <span className="text-gradient-primary">AI</span>
              </h1>
              <p className="lead text-secondary fs-5 mb-5 px-md-5">
                Describe your specific needs, budgets, or preferences in plain English. Our assistant parses matches using generative AI.
              </p>
              
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onGetRecommendations={handleGetRecommendations}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Results / Catalog Section */}
      <main className="container flex-grow-1 pb-5">
        <div className="d-flex justify-content-between align-items-center border-bottom border-secondary border-opacity-25 pb-3 mb-4 mt-5">
          <div>
            <h2 className="h4 text-white fw-bold mb-1">
              {isAiMode ? "🤖 Recommendations Generated" : "Explore Product Catalog"}
            </h2>
            <p className="text-secondary small mb-0">
              {isAiMode ? "Sorted by AI suitability ranking" : "Browse all default available categories"}
            </p>
          </div>
          <div className="d-flex align-items-center gap-3">
            {isAiMode && (
              <button
                onClick={handleReset}
                className="btn btn-outline-custom btn-sm rounded-pill px-3"
                disabled={isLoading}
              >
                Reset Catalog
              </button>
            )}
            <span className="badge bg-primary bg-opacity-25 border border-primary border-opacity-25 text-primary fs-6 px-3 py-2 rounded-pill">
              {filteredProducts.length} {filteredProducts.length === 1 ? "Product" : "Products"}
            </span>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center my-5 py-5">
            <div className="spinner-border text-primary mb-3" role="status" style={{ width: '4rem', height: '4rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-secondary fs-5 fw-semibold animate-pulse">
              AI is analyzing your preferences...
            </p>
          </div>
        )}

        {/* Error State */}
        {!isLoading && error && (
          <div className="alert alert-danger border-0 shadow-lg p-4 mb-5 rounded-4" role="alert" style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.2) !important" }}>
            <div className="d-flex align-items-center gap-3">
              <span className="fs-1">⚠️</span>
              <div>
                <h5 className="alert-heading text-white fw-bold mb-1">Service Communication Issue</h5>
                <p className="text-secondary mb-0">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Products Grid / Out-of-scope / Empty State */}
        {!isLoading && !error && (
          isOutOfScope ? (
            // Query is completely outside our catalog
            <div className="text-center py-5 border border-secondary border-opacity-25 rounded-4 bg-dark bg-opacity-50 shadow-sm mx-auto" style={{ maxWidth: "640px" }}>
              <span className="fs-1 mb-3 d-inline-block">🤷</span>
              <h4 className="text-white fw-bold">This is outside our catalog.</h4>
              <p className="text-secondary px-4 mb-2">
                We only carry <strong className="text-primary">Smartphones, Laptops, Headphones, Smartwatches</strong>, and <strong className="text-primary">Tablets</strong>.
              </p>
              <p className="text-secondary small px-4 mb-4">
                Try asking something like <em>"best headphones for calls"</em> or <em>"a light laptop under $1400"</em>.
              </p>
              <button onClick={handleReset} className="btn btn-gradient rounded-pill px-4">
                Browse All Products
              </button>
            </div>
          ) : filteredProducts.length > 0 ? (
            <ProductList products={filteredProducts} isRecommended={isAiMode} />
          ) : (
            // Query was in-scope but no specific matches
            <div className="text-center py-5 border border-secondary border-opacity-25 rounded-4 bg-dark bg-opacity-50 shadow-sm mx-auto" style={{ maxWidth: "600px" }}>
              <span className="fs-1 mb-3 d-inline-block">🔍</span>
              <h4 className="text-white fw-bold">No exact match found.</h4>
              <p className="text-secondary small px-4 mb-4">
                Try being more specific — mention the brand, use-case, or budget (e.g. <em>"Samsung phone under $500"</em>).
              </p>
              <button onClick={handleReset} className="btn btn-outline-custom rounded-pill px-4">
                View All Products
              </button>
            </div>
          )
        )}
      </main>

      {/* Footer */}
      <footer className="py-4 text-center mt-auto custom-navbar">
        <div className="container">
          <p className="text-secondary small mb-0">
            Powered by Google Gemini AI • Built with React & Bootstrap
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
