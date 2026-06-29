// products.js
// Static product data used as the base dataset for the recommendation system.
// Each product has an id, name, category, price, description, and image.

const products = [
  // ── Smartphones ──────────────────────────────────────────────────────────
  {
    id: 1,
    name: "Samsung Galaxy S24 Ultra",
    category: "Smartphones",
    price: 1299.99,
    description:
      "Flagship Android phone with a 6.8-inch Dynamic AMOLED display, 200 MP camera, built-in S Pen, and Snapdragon 8 Gen 3 chipset.",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 2,
    name: "Apple iPhone 15 Pro",
    category: "Smartphones",
    price: 1099.99,
    description:
      "Apple's pro-tier smartphone featuring a titanium frame, A17 Pro chip, 48 MP main camera, and Action Button for quick controls.",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 3,
    name: "Google Pixel 8a",
    category: "Smartphones",
    price: 499.99,
    description:
      "Mid-range Google phone powered by the Tensor G3 chip, offering seven years of OS updates and an excellent computational photography experience.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&auto=format&fit=crop&q=60",
  },

  // ── Laptops ──────────────────────────────────────────────────────────────
  {
    id: 4,
    name: "Apple MacBook Air M3",
    category: "Laptops",
    price: 1299.99,
    description:
      "Ultra-thin laptop with the Apple M3 chip, 15-inch Liquid Retina display, up to 18-hour battery life, and fanless silent design.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 5,
    name: "Dell XPS 15",
    category: "Laptops",
    price: 1899.99,
    description:
      "Premium Windows laptop with a 15.6-inch OLED display, Intel Core i9 processor, NVIDIA RTX 4070 GPU, and a sleek CNC aluminium chassis.",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 6,
    name: "Lenovo ThinkPad X1 Carbon Gen 12",
    category: "Laptops",
    price: 1649.99,
    description:
      "Business ultrabook weighing just 1.12 kg, featuring an Intel Core Ultra 7 CPU, MIL-SPEC durability, and a stunning 14-inch IPS anti-glare display.",
    image: "https://images.unsplash.com/photo-1585241936222-7935cfed142a?w=400&auto=format&fit=crop&q=60",
  },

  // ── Headphones ───────────────────────────────────────────────────────────
  {
    id: 7,
    name: "Sony WH-1000XM5",
    category: "Headphones",
    price: 349.99,
    description:
      "Industry-leading wireless noise-cancelling headphones with 30-hour battery, multipoint connection, and crystal-clear call quality.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 8,
    name: "Apple AirPods Pro 2nd Gen",
    category: "Headphones",
    price: 249.99,
    description:
      "True wireless earbuds with Active Noise Cancellation, Transparency mode, Adaptive Audio, and up to 30 hours total battery with the MagSafe case.",
    image: "https://images.unsplash.com/photo-1588449668365-d15e397f6787?w=400&auto=format&fit=crop&q=60",
  },

  // ── Smartwatches ─────────────────────────────────────────────────────────
  {
    id: 9,
    name: "Apple Watch Series 9",
    category: "Smartwatches",
    price: 399.99,
    description:
      "Advanced smartwatch with the new S9 chip, Double Tap gesture, always-on Retina display, blood oxygen sensor, and ECG capability.",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 10,
    name: "Samsung Galaxy Watch 6 Classic",
    category: "Smartwatches",
    price: 329.99,
    description:
      "Premium Android smartwatch with a rotating bezel, 1.5-inch Super AMOLED display, advanced sleep tracking, and body composition analysis.",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&auto=format&fit=crop&q=60",
  },

  // ── Tablets ──────────────────────────────────────────────────────────────
  {
    id: 11,
    name: "Apple iPad Pro 12.9-inch M4",
    category: "Tablets",
    price: 1099.99,
    description:
      "Pro tablet powered by the M4 chip with an Ultra Retina XDR OLED display, Apple Pencil Pro support, and Thunderbolt 4 connectivity.",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 12,
    name: "Samsung Galaxy Tab S9 FE",
    category: "Tablets",
    price: 449.99,
    description:
      "Fan-edition Android tablet with a 10.9-inch LCD display, IP68 water resistance, S Pen included, and a long-lasting 10,090 mAh battery.",
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&auto=format&fit=crop&q=60",
  },
];

export default products;
