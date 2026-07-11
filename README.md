# 🛒 E-Commerce Product Listing Application

A responsive e-commerce product listing and detail application built as part of the **Leegality Frontend Engineer Assessment**. It uses the public [DummyJSON Products API](https://dummyjson.com/docs/products) and is built with **React + Vite + Tailwind CSS**.

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Build tool & dev server |
| React Router v7 | Client-side routing |
| Tailwind CSS v3 | Styling |
| Axios | HTTP requests |
| Lucide React | Icons |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx         # Sticky header with logo & search bar
│   ├── FilterSidebar.jsx  # Category, Brand & Price filters
│   ├── ProductCard.jsx    # Individual product card
│   └── Pagination.jsx     # Page navigation controls
├── pages/
│   ├── ProductListingPage.jsx  # Home page — product grid + optional sidebar
│   └── ProductDetailPage.jsx   # Product detail view
├── services/
│   └── apiService.js      # All DummyJSON API calls + client-side filtering
├── App.jsx                # Router setup
├── main.jsx               # Entry point
└── index.css              # Global styles + Tailwind directives
```

---

## ✨ Features

### 🏠 Home Page (`/`)
- Displays all products in a **clean grid layout** (no sidebar)
- Products shown as cards with **Image, Name, Price, and Star Rating**
- Click any card to navigate to its **Detail Page**
- **Pagination** to browse through all products

### 🔍 Search
- **Global search bar** in the header
- On search → switches to a **two-column layout** (Filter Sidebar + Results)
- Products are filtered by title and description match
- **Categories are automatically selected** in the sidebar based on matched results

### 🎛️ Filter Sidebar (visible when searching)
- **Categories** — fetched dynamically from `https://dummyjson.com/products/category-list`; supports multi-select via checkboxes
- **Brands** — dynamically loaded based on selected categories; appears only when categories are selected
- **Price Range** — Min/Max price inputs with an Apply button
- **Reset Filter** button — clears all active filters in one click
- All filters work **together** (AND logic)

### 📄 Product Detail Page (`/product/:id`)
- **← Back** button to return to previous results (filters preserved via URL)
- Shows: Product Image, Name, Price, Star Rating, Description, Brand, Category
- Displays **customer reviews** (from API or fallback mock reviews)

---

## 🔗 API Endpoints Used

| Endpoint | Purpose |
|---|---|
| `GET /products?limit=0` | Fetch all products for client-side filtering |
| `GET /products/category-list` | Fetch all category names for sidebar |
| `GET /products/{id}` | Fetch single product for detail page |

> **Note:** Since DummyJSON does not natively support multi-category, brand, or price-range filtering, all filtering is performed **client-side** after fetching the full product list.

---

## ⚙️ Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9

### Installation & Running

```bash
# 1. Navigate to the app directory
cd app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

App will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

---

## 🧭 Routing

| Route | Page |
|---|---|
| `/` | Product Listing Page (full-width grid) |
| `/?search=query` | Product Listing Page with Sidebar + Filters |
| `/product/:id` | Product Detail Page |

> Filter state (category, brand, price, search, page) is persisted in **URL Search Parameters**, so the browser Back button always restores the exact filter state.
