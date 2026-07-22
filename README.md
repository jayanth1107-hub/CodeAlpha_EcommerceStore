# CodeAlpha_EcommerceStore 🛒

A complete, premium, and fully responsive **Full-Stack E-Commerce Web Application** built with the **MERN (React/Vite, Node.js, Express, MongoDB)** tech stack, designed as a showcase project for the **CodeAlpha Full Stack Development Internship**.

The store includes complete role-based authorization (shoppers vs staff admins), inventory levels monitoring, interactive filtering/search, and persistent billing history dashboards.

---

## 🎨 Visual Preview Themes

- **Colors:** White background, Royal Blue accents, and Slate/Dark-Gray typographic contrasts.
- **Micro-Animations:** Fluid product card translation states, status badge loading pulses, spinner loaders, and custom reactive alert popups.
- **Responsiveness:** Precision-tested layouts matching Ultra-wide Desktops, standard Laptops, Tablets, and Mobile screen viewports.

---

## ⚙️ Core Technical Features

### 🔐 Authentication & Security
*   **Customer & Admin Registration:** Dedicated sign-up with role configuration.
*   **JWT session cookies:** Issued upon authentication to maintain sessions securely.
*   **Stateful Route Guarding:** `<ProtectedRoute>` prevents unauthorized URL traversal to customer checkouts, profiles, or admin panels.
*   **Bcrypt Password Encryption:** One-way salt hashing securely performed on the backend database layer.

### 🛍️ Shopper Experience
*   **Dynamic Landing Page:** Features editorial-style hero boards, category badges, "Featured Products" (ratings-driven), and "New Arrivals".
*   **Store Catalog Filters:** Server-supported search indexing, category tags, and price/rating sorting.
*   **Detailed Product Pages:** Specifications, verified seller markers, real-time quantity controls (clamped by stock levels), and related products recommendations.
*   **Dynamic Cart:** Quantity recalculation, live tax computations, and shipping triggers.
*   **Checkout Flow:** Full address validations, payment options (Credit Card, PayPal, COD), and stock level checks.
*   **Order Success:** Provides unique Order IDs.
*   **Invoice history Tracker:** Displays date-stamped billing details, itemized lists, and live delivery status tracker.

### 🛡️ Administrative Portal (`admin@codealpha.com` panel)
*   **Live Sales Metrics:** Summarizes gross revenue, orders count, stock, and total registered users.
*   **Product Manager:** Create new products, edit existing descriptions, update prices or stocks, or delete obsolete models.
*   **Invoice Tracker:** Tabulates order logs, details customer contacts, and offers quick status updates (Pending ➔ Processing ➔ Shipped ➔ Delivered ➔ Cancelled).
*   **Auditing List:** Lists registered profiles, roles, and dates created.

---

## 📂 Project Folder Structure

```text
CodeAlpha_EcommerceStore/
├── server/                    # Express.js Backend Architecture (MVC)
│   ├── config/                # Database and configurations
│   ├── controllers/           # API Controller route handlers
│   │   ├── authController.ts  # Handles register, login, profiles
│   │   ├── orderController.ts # Handles placements, status modifications
│   │   ├── productController.ts # Handles searches, filters, CRUD actions
│   │   └── userController.ts  # Handles user lists and lookups
│   ├── data/                  # Simulated MongoDB/Mongoose local JSON stores
│   ├── middleware/            # Custom express routing security guards
│   ├── models/                # Schema models (User, Product, Order)
│   └── routes/                # Backend API REST endpoints
├── src/                       # React 19 Client Architecture
│   ├── components/            # Reusable UI items (Navbar, Footer, ProductCard)
│   ├── context/               # Global states (AuthContext, CartContext)
│   ├── pages/                 # Full view layouts (Home, Cart, Admin, Checkout)
│   ├── services/              # API communication layer (Axios intercepts)
│   ├── types.ts               # Shared TypeScript structures
│   └── index.css              # Custom Tailwind CSS v4 styling
├── package.json               # Full project workspace scripts
├── server.ts                  # Main Unified full-stack server
└── vite.config.ts             # Vite development environment rules
```

---

## 🔑 Environment Variables (`.env.example`)

Create a `.env` file at the root directory of the project:

```env
# Server Port (Defaults to 3000)
PORT=3000

# JSON Web Token Secret Key
JWT_SECRET="codealpha_secret_key_123_super_secure"

# MongoDB Database Connection String (Optional, falls back to local JSON files)
MONGODB_URI="mongodb+srv://admin:pass@cluster.mongodb.net/codealpha_db"
```

---

## 📡 REST API Specifications

### 🔐 Auth Endpoint (`/api/auth`)
*   `POST  /register` - Creates a new account. Returns token and user profile.
*   `POST  /login` - Logs in a registered user. Returns token and user profile.
*   `GET   /profile` - Retrieves authenticated profile details. (Requires Token).

### 🏷️ Product Catalog (`/api/products`)
*   `GET   /` - Lists all products. Supports query parameters `?category=`, `?search=`, and `?sort=`.
*   `GET   /:id` - Retrieves individual product details.
*   `POST  /` - Adds a new product to inventory. (Admin Only).
*   `PUT   /:id` - Updates specific product metrics. (Admin Only).
*   `DELETE /:id` - Removes product from catalog. (Admin Only).

### 📦 Order Placement (`/api/orders`)
*   `POST  /` - Places a new order, validates stock, and deducts quantities. (Requires Token).
*   `GET   /my` - Lists order records for the logged-in user. (Requires Token).
*   `GET   /` - Lists all orders for administrative processing. (Admin Only).
*   `PUT   /:id/status` - Updates billing/shipping status. (Admin Only).

### 👥 Shopper Accounts (`/api/users`)
*   `GET   /` - Lists registered shopper accounts. (Admin Only).
*   `GET   /:id` - Retrieves detailed shopper account records. (Admin Only).

---

## 🚀 Getting Started & Local Installation

### Prerequisites
*   **Node.js** (v18 or later)
*   **npm** (Node Package Manager)

### Steps

1.  **Clone or Unpack the project:**
    ```bash
    git clone https://github.com/YourUsername/CodeAlpha_EcommerceStore.git
    cd CodeAlpha_EcommerceStore
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Launch the development server:**
    ```bash
    npm run dev
    ```
    The application will launch on **http://localhost:3000**, with Express proxying both backend APIs and Vite serving React client hot module replacements on the exact same port!

4.  **Perform production builds:**
    ```bash
    npm run build
    ```
    This builds the static React assets into `/dist` and bundles the entire Express TypeScript server into a single, optimized `/dist/server.cjs` file.

5.  **Run the production server:**
    ```bash
    npm run start
    ```

---

## 🖥️ Evaluator Demo Login Accounts

Test out the application immediately using the pre-seeded credentials:

*   **Standard Customer Profile:**
    *   **Email:** `john@example.com`
    *   **Password:** `UserPassword123`
*   **Staff Administrator Profile:**
    *   **Email:** `admin@codealpha.com`
    *   **Password:** `AdminPassword123`

---

## ☁️ Production Deployment Instructions

### Deploying Frontend (e.g. Vercel)
Set up a redirect rewrite in `vercel.json` if hosting static-only, or run as a full-stack Node server:
```json
{
  "rewrites": [{ "source": "/api/(.*)", "destination": "https://your-backend.render.com/api/$1" }]
}
```

### Deploying Backend (e.g. Render / Heroku / Cloud Run)
1.  Connect your GitHub repository.
2.  Set Environment variables: `NODE_ENV=production`, `PORT=3000`, `JWT_SECRET`.
3.  Set Build command: `npm run build`
4.  Set Start command: `npm run start`

---

*This project is dedicated to the CodeAlpha Internship portfolio evaluation. Built with 💙 by Google AI Studio's AI Coding Agent.*
