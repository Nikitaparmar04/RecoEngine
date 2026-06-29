# 🤖 AI Product Recommendation System

A modern React application that uses **Google Gemini AI** to recommend products based on natural language input. Built with React, Vite, Bootstrap 5, and Axios.

![Demo](https://img.shields.io/badge/Status-Live-brightgreen) ![React](https://img.shields.io/badge/React-18-blue) ![Gemini](https://img.shields.io/badge/Gemini-2.5--Flash-orange)

---

## ✨ Features

- 🔍 **Natural Language Search** — Describe your needs in plain English
- 🤖 **Gemini 2.5 Flash AI** — Intelligent product matching using generative AI
- 🌙 **Dark Theme UI** — Premium dark design with glassmorphism effects
- 📱 **Fully Responsive** — Works on desktop, tablet, and mobile
- ⚡ **Loading States** — Spinner while AI is processing
- 🚫 **Out-of-Scope Detection** — Friendly message when query is outside catalog
- 🔄 **Reset Catalog** — Return to full product list anytime

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 + Vite | Frontend framework & build tool |
| Bootstrap 5 | UI components & responsive grid |
| Axios | HTTP requests to Gemini API |
| Google Gemini 2.5 Flash | AI-powered recommendations |
| Vanilla CSS | Custom dark theme & animations |

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/recommendation-system.git
cd recommendation-system
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up your API key
```bash
# Copy the example env file
cp .env.example .env
```

Then open `.env` and replace the placeholder with your actual Gemini API key:
```
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

> 🔑 Get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Product Catalog

The app includes **12 products** across 5 categories:
- 📱 Smartphones (Samsung, Apple, Google)
- 💻 Laptops (MacBook, Dell XPS, ThinkPad)
- 🎧 Headphones (Sony, AirPods, Bose)
- ⌚ Smartwatches (Apple Watch, Samsung Galaxy Watch)
- 📟 Tablets (iPad Pro, Samsung Galaxy Tab)

---

## 🧪 Example Queries

Try these in the search bar:

```
"best smartphone under $500"
"noise cancelling headphones for travel"
"lightweight laptop for college"
"smartwatch for fitness tracking"
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── ProductCard.jsx      # Individual product display card
│   ├── ProductList.jsx      # Responsive grid of product cards
│   └── SearchBar.jsx        # Search input with AI button
├── data/
│   └── products.js          # Static product dataset (12 items)
├── services/
│   └── gemini.js            # Gemini API integration layer
├── App.jsx                  # Root component & state management
├── main.jsx                 # Entry point
└── index.css                # Dark theme & custom styles
```

---

## 📄 License

MIT License — feel free to use this project for learning or portfolio purposes.

---

Made with ❤️ using React + Google Gemini AI
