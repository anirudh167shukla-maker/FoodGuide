# FoodGuide — Comprehensive Technical Architecture & File-by-File Documentation

> **FoodGuide** is a modern full-stack food discovery and delivery web application built with **React (Vite) + Tailwind CSS** on the frontend, **Node.js + Express** on the backend, **MySQL / In-Memory Seed Sync** for data persistence, **JWT Authentication** for multi-role security, and an **AI Meal Decision Engine ("What Should I Eat?")**.

---

## 📑 Table of Contents
1. [Project Overview & Role-Based Access](#1-project-overview--role-based-access)
2. [High-Level System Architecture & Flowchart](#2-high-level-system-architecture--flowchart)
3. [Database Architecture & Schema Analysis](#3-database-architecture--schema-analysis)
4. [File-by-File Complete Reference Directory](#4-file-by-file-complete-reference-directory)
   - [Root Configuration Files](#41-root-configuration-files)
   - [Backend Core & Server Files](#42-backend-core--server-files)
   - [Backend Middleware](#43-backend-middleware)
   - [Backend Controllers & Services](#44-backend-controllers--services)
   - [Backend API Routes](#45-backend-api-routes)
   - [Backend Database Migrations & Seeds](#46-backend-database-migrations--seeds)
   - [Frontend Configuration & Entry Points](#47-frontend-configuration--entry-points)
   - [Frontend State Management & Context Providers](#48-frontend-state-management--context-providers)
   - [Frontend API Service Layer](#49-frontend-api-service-layer)
   - [Frontend Reusable Common Components](#410-frontend-reusable-common-components)
   - [Frontend Customer Domain Components](#411-frontend-customer-domain-components)
   - [Frontend Restaurant Owner Components](#412-frontend-restaurant-owner-components)
   - [Frontend Administrator Components](#413-frontend-administrator-components)
   - [Frontend Customer Pages](#414-frontend-customer-pages)
   - [Frontend Restaurant Owner Pages](#415-frontend-restaurant-owner-pages)
   - [Frontend Administrator Pages](#416-frontend-administrator-pages)
5. [API Endpoint Catalog & Payload Specifications](#5-api-endpoint-catalog--payload-specifications)
6. [Step-by-Step Installation & Run Guide](#6-step-by-step-installation--run-guide)

---

## 1. Project Overview & Role-Based Access

FoodGuide is structured around three distinct personas:

```
                  ┌─────────────────────────────────┐
                  │       FoodGuide Platform        │
                  └────────────────┬────────────────┘
                                   │
         ┌─────────────────────────┼─────────────────────────┐
         ▼                         ▼                         ▼
   ┌───────────┐            ┌──────────────┐          ┌─────────────┐
   │ CUSTOMER  │            │ RESTAURANT   │          │    ADMIN    │
   │           │            │    OWNER     │          │             │
   └─────┬─────┘            └──────┬───────┘          └──────┬──────┘
         │                         │                         │
  • Search & Filter         • Kitchen Dashboard       • Global Metrics
  • AI "What to Eat?"       • Menu Management         • User Moderation
  • Multi-Store Conflict    • In-Stock Toggles        • Restaurant Approval
  • Checkout & Vouchers     • Order Pipeline Stepper  • Order Analytics
  • Live Order Tracking     • Review Replies          • System Health
  • Star Reviews & Tips
```

---

## 2. High-Level System Architecture & Flowchart

```mermaid
graph TD
    Client["React 18 + Tailwind CSS (Vite SPA)"]
    APIProxy["Vite Dev Server Proxy (:5173/api)"]
    Express["Express REST API (:5005)"]
    AuthMid["JWT Auth Middleware & Role Guard"]
    RecEngine["Modular AI Recommendation Engine"]
    MockDB["In-Memory Sync Engine"]
    MySQL["MySQL Connection Pool"]

    Client -->|HTTP / Axios| APIProxy
    APIProxy -->|Forward| Express
    Express --> AuthMid
    AuthMid --> Controllers["Controllers Layer"]
    Controllers --> RecEngine
    Controllers --> MockDB
    MockDB -.->|Fallback / Pool| MySQL
```

---

## 3. Database Architecture & Schema Analysis

The database consists of **10 interconnected relational tables** with foreign keys, index optimizations, and cascade rules:

```mermaid
erDiagram
    USERS ||--o{ ADDRESSES : "has many"
    USERS ||--o{ RESTAURANTS : "owns"
    USERS ||--o{ ORDERS : "places"
    USERS ||--o{ REVIEWS : "writes"
    RESTAURANTS ||--o{ CATEGORIES : "organizes"
    RESTAURANTS ||--o{ MENU_ITEMS : "offers"
    RESTAURANTS ||--o{ ORDERS : "receives"
    RESTAURANTS ||--o{ REVIEWS : "receives"
    CATEGORIES ||--o{ MENU_ITEMS : "groups"
    USERS ||--o| CARTS : "has"
    CARTS ||--o{ CART_ITEMS : "contains"
    MENU_ITEMS ||--o{ CART_ITEMS : "added to"
    ORDERS ||--o{ ORDER_ITEMS : "contains"
    MENU_ITEMS ||--o{ ORDER_ITEMS : "snapshot of"
    ORDERS ||--o| REVIEWS : "generates"
```

### Table Definitions:
1. **`users`**: Stores user authentication records, hashed passwords (`bcrypt`), phone numbers, profile avatars, active status, and ENUM roles (`CUSTOMER`, `RESTAURANT_OWNER`, `ADMIN`).
2. **`addresses`**: Stores saved delivery locations for customers (Home, Work, Other) with street address, coordinates, postal codes, and default selection flags.
3. **`restaurants`**: Core restaurant profiles containing owner foreign key, name, cuisine tags, branding photos, delivery fees, minimum order thresholds, average ratings, and opening/closing hours.
4. **`categories`**: Menu organization groups belonging to each restaurant (e.g., Wood-Fired Pizzas, Handmade Pastas, Desserts).
5. **`menu_items`**: Individual dishes with pricing, descriptions, images, vegetarian status, active availability toggles, and featured/bestseller flags.
6. **`carts` & `cart_items`**: Server-side cart persistence supporting single-restaurant enforcement and cooking requests.
7. **`orders`**: Master record of placed orders with unique order numbers (`FG-YYYYMMDD-XXXX`), customer details snapshot, status timeline (`PLACED`, `CONFIRMED`, `PREPARING`, `OUT_FOR_DELIVERY`, `DELIVERED`, `CANCELLED`), payment methods (`CARD`, `UPI`, `CASH_ON_DELIVERY`), and subtotal/tax calculations.
8. **`order_items`**: Line items of each order preserving historical unit prices and item names at time of purchase.
9. **`reviews`**: 1-to-5 star ratings, feedback comments, timestamps, and restaurant owner replies.

---

## 4. File-by-File Complete Reference Directory

Below is the exhaustive, file-by-file documentation of every file in the project.

---

### 4.1 Root Configuration Files

#### [`package.json`](file:///Users/anirudhshukla/Documents/food%20delivery/package.json)
- **Role**: Root orchestrator for the entire workspace.
- **Use**: Provides unified npm scripts (`npm run dev:backend`, `npm run dev:frontend`, `npm run build:frontend`) to run backend and frontend concurrently from a single terminal.

#### [`schema.sql`](file:///Users/anirudhshukla/Documents/food%20delivery/schema.sql)
- **Role**: Root MySQL database schema definition.
- **Use**: Contains full DDL queries to create all 10 tables, foreign key constraints, indexes, cascade deletions, and database triggers for automatic rating re-calculation.

#### [`README.md`](file:///Users/anirudhshukla/Documents/food%20delivery/README.md)
- **Role**: High-level overview and quickstart guide for repository visitors and developers.

---

### 4.2 Backend Core & Server Files

#### [`backend/src/server.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/server.js)
- **Role**: Backend server entry point.
- **Use**: Initializes environment variables via `dotenv`, starts the Express HTTP server on port `5005`, and outputs the health check status on startup.

#### [`backend/src/app.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/app.js)
- **Role**: Express Application Configuration.
- **Use**: Configures global middlewares (`cors`, `express.json()`, `morgan` HTTP logger), mounts all 8 API route groups under `/api/*`, defines `/api/health`, and attaches centralized error handlers.

#### [`backend/src/config/db.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/config/db.js)
- **Role**: MySQL Connection Pool & Fallback Engine.
- **Use**: Manages connection pooling to MySQL using `mysql2/promise` with automatic error trapping. If MySQL is not running locally, seamlessly continues using the in-memory store so development and testing never stall.

#### [`backend/package.json`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/package.json)
- **Role**: Backend dependency descriptor.
- **Use**: Defines backend packages (`express`, `mysql2`, `jsonwebtoken`, `bcryptjs`, `cors`, `morgan`, `dotenv`) and startup scripts (`npm run dev` with nodemon / `npm start`).

#### [`backend/.env`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/.env) & [`backend/.env.example`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/.env.example)
- **Role**: Environment variables configuration.
- **Use**: Defines `PORT=5005`, `JWT_SECRET`, and MySQL connection credentials (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`).

---

### 4.3 Backend Middleware

#### [`backend/src/middleware/auth.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/middleware/auth.js)
- **Role**: JWT Authentication Middleware.
- **Use**: Extracts the `Bearer <token>` from the HTTP `Authorization` header, verifies the signature against `JWT_SECRET`, decodes the payload, and attaches `req.user` (`id`, `email`, `role`, `name`) to the request. Returns `401 Unauthorized` if missing or invalid.

#### [`backend/src/middleware/roleGuard.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/middleware/roleGuard.js)
- **Role**: Role-Based Authorization Guard (`requireRole`).
- **Use**: Restricts access to sensitive routes based on user role (`CUSTOMER`, `RESTAURANT_OWNER`, `ADMIN`). Returns `403 Forbidden` if the user's role is not within the authorized array.

#### [`backend/src/middleware/errorHandler.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/middleware/errorHandler.js)
- **Role**: Centralized Express Error Handler.
- **Use**: Catches unhandled exceptions across all asynchronous route handlers, logs stack traces, and formats clean JSON error responses `{ success: false, message }` with appropriate HTTP status codes.

---

### 4.4 Backend Controllers & Services

#### [`backend/src/services/recommendationEngine.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/services/recommendationEngine.js)
- **Role**: Modular AI & Algorithmic Recommendation Engine.
- **Use**: Encapsulates `RecommendationEngine.generateRecommendations(preferences, database)`. Evaluates budget boundaries, dietary constraints (Vegetarian / Non-Veg), cuisine preferences, spice tolerances, meal types, and user moods (Comfort, Healthy, Feast, Quick Bite, Cozy, Sweet Tooth). Calculates a match percentage and synthesizes human-readable **AI reasoning explanations** for every suggested dish. Can be swapped with direct Google Gemini / OpenAI API calls without changing the API contract.

#### [`backend/src/utils/mockDatabase.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/utils/mockDatabase.js)
- **Role**: In-Memory Seed State & Data Store.
- **Use**: Houses synchronized mock database tables populated with all seed accounts (Admin, 3 Restaurant Owners, Customers), multiple restaurants, categorized menus, past orders, and verified customer reviews for instant test execution.

#### [`backend/src/controllers/authController.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/controllers/authController.js)
- **Role**: Authentication Controller.
- **Use**: Implements user registration (`POST /api/auth/register`), password hashing with `bcryptjs`, login verification (`POST /api/auth/login`), active user session lookup (`GET /api/auth/me`), and profile updates (`PUT /api/auth/profile`).

#### [`backend/src/controllers/restaurantController.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/controllers/restaurantController.js)
- **Role**: Restaurant Discovery & Public Controller.
- **Use**: Handles restaurant queries (`GET /api/restaurants`) with multi-filtering (city, cuisine, search keyword, minimum rating, free delivery, sorting), location city lists, single restaurant profiles by ID with categorized menus, and owner restaurant updates.

#### [`backend/src/controllers/menuController.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/controllers/menuController.js)
- **Role**: Menu & Dish Inventory Management Controller.
- **Use**: Empowers restaurant owners to create categories, add new dishes with photos and pricing, update existing menu items, toggle real-time dish availability (In Stock / Sold Out), and delete dishes.

#### [`backend/src/controllers/orderController.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/controllers/orderController.js)
- **Role**: Order Lifecycle & Fulfillment Controller.
- **Use**: Handles checkout order creation (`POST /api/orders`), customer order history lookup (`GET /api/orders`), single order status tracking by ID, customer order cancellation (when placed), and restaurant owner status transitions (`PLACED` $\to$ `CONFIRMED` $\to$ `PREPARING` $\to$ `OUT_FOR_DELIVERY` $\to$ `DELIVERED`).

#### [`backend/src/controllers/reviewController.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/controllers/reviewController.js)
- **Role**: Reviews & Ratings Controller.
- **Use**: Allows customers to submit 1-to-5 star ratings and reviews for completed orders, automatically updates the restaurant's aggregate average score, and enables restaurant owners to post public replies.

#### [`backend/src/controllers/userController.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/controllers/userController.js)
- **Role**: Customer Address Book Controller.
- **Use**: Manages saved delivery addresses (`GET /api/users/addresses`, `POST /api/users/addresses`, update, delete, and set default address).

#### [`backend/src/controllers/adminController.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/controllers/adminController.js)
- **Role**: Platform Administration Controller.
- **Use**: Computes platform analytics (total revenue, gross order volume, active customer and restaurant counts), provides user management with account activation/deactivation, restaurant status approvals, and global order audits.

#### [`backend/src/controllers/recommendationController.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/controllers/recommendationController.js)
- **Role**: AI Recommendation Controller.
- **Use**: Receives user meal criteria and returns ranked matching dishes with AI reasoning from `RecommendationEngine`.

---

### 4.5 Backend API Routes

- [`backend/src/routes/authRoutes.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/routes/authRoutes.js): Routes for `/api/auth/register`, `/login`, `/me`, `/profile`.
- [`backend/src/routes/restaurantRoutes.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/routes/restaurantRoutes.js): Public routes for `/api/restaurants`, `/locations`, `/:id`, `/:id/reviews`.
- [`backend/src/routes/menuRoutes.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/routes/menuRoutes.js): Protected owner routes for `/api/owner/restaurant`, `/categories`, `/menu-items`, `/orders`, `/reviews/:id/reply`.
- [`backend/src/routes/orderRoutes.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/routes/orderRoutes.js): Customer ordering routes for `/api/orders`, `/:id`, `/:id/cancel`.
- [`backend/src/routes/reviewRoutes.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/routes/reviewRoutes.js): Route for `POST /api/reviews`.
- [`backend/src/routes/userRoutes.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/routes/userRoutes.js): Customer address routes for `/api/users/addresses`.
- [`backend/src/routes/adminRoutes.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/routes/adminRoutes.js): Administrator routes for `/api/admin/analytics`, `/users`, `/restaurants`, `/orders`.
- [`backend/src/routes/recommendationRoutes.js`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/src/routes/recommendationRoutes.js): AI recommendation route for `POST /api/recommendations`.

---

### 4.6 Backend Database Migrations & Seeds

#### [`backend/database/schema.sql`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/database/schema.sql)
- **Role**: Backend database schema migration script.
- **Use**: Provisions tables, constraints, foreign keys, and indexes in MySQL.

#### [`backend/database/seed.sql`](file:///Users/anirudhshukla/Documents/food%20delivery/backend/database/seed.sql)
- **Role**: Database seed script.
- **Use**: Populates MySQL with realistic initial data including Admin, Restaurant Owners (Mario Rossi, Priya Sharma, David Chen), sample restaurants, menu categories, dishes, past orders, and reviews.

---

### 4.7 Frontend Configuration & Entry Points

#### [`frontend/package.json`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/package.json)
- **Role**: Frontend dependency manifest.
- **Use**: Declares React 18, React Router v6, Axios, Lucide Icons, Canvas Confetti, Tailwind CSS, PostCSS, and Vite build tooling.

#### [`frontend/vite.config.js`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/vite.config.js)
- **Role**: Vite Build & Dev Server Configuration.
- **Use**: Configures React plugin, dev server on port 5173, and API proxy forwarding `/api` requests to backend server on `http://localhost:5005`.

#### [`frontend/tailwind.config.js`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/tailwind.config.js)
- **Role**: Tailwind CSS Customization Configuration.
- **Use**: Extends the default color palette with warm primary saffron/coral tones (`#FF5200`), custom box shadows (`shadow-subtle`, `shadow-elevated`, `shadow-floating`), and custom border radiuses.

#### [`frontend/postcss.config.js`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/postcss.config.js)
- **Role**: PostCSS Plugin Pipeline.
- **Use**: Chains `tailwindcss` and `autoprefixer` to process modern CSS rules.

#### [`frontend/index.html`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/index.html)
- **Role**: Single-page application HTML entry.
- **Use**: Sets page title, viewport configurations for mobile responsiveness, Google Fonts (Plus Jakarta Sans), and mounts the root `#root` container.

#### [`frontend/src/index.css`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/index.css)
- **Role**: Global CSS Stylesheet.
- **Use**: Injects Tailwind directives (`@tailwind base; components; utilities;`), custom scrollbar hiding utilities (`.scrollbar-none`), and smooth transitions.

#### [`frontend/src/main.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/main.jsx)
- **Role**: React Application Bootstrap Entry.
- **Use**: Uses `ReactDOM.createRoot` to render `<App />` into the DOM within `React.StrictMode`.

#### [`frontend/src/App.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/App.jsx)
- **Role**: Master Routing & Provider Hierarchy.
- **Use**: Wraps the application in `BrowserRouter`, `AuthProvider`, `LocationProvider`, and `CartProvider`. Configures all public, customer-protected, owner-protected, and admin-protected routes, rendering the `Navbar`, `CartDrawer`, `MobileBottomNav`, and `Footer`.

---

### 4.8 Frontend State Management & Context Providers

#### [`frontend/src/context/AuthContext.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/context/AuthContext.jsx)
- **Role**: Global Authentication & Session State.
- **Use**: Manages user login, registration, JWT persistence in `localStorage` (`foodguide_token`), role flags (`isCustomer`, `isOwner`, `isAdmin`), session revalidation on refresh, logout, and convenient **1-Click Demo Login** shortcuts.

#### [`frontend/src/context/CartContext.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/context/CartContext.jsx)
- **Role**: Global Shopping Basket & Billing State.
- **Use**: Manages cart items, item additions with custom instructions, quantity increments/decrements, tax (5%) and delivery fee calculations, slide-over drawer visibility, and **single-restaurant conflict detection** (prompting modal if adding items from another restaurant).

#### [`frontend/src/context/LocationContext.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/context/LocationContext.jsx)
- **Role**: Delivery Location State.
- **Use**: Manages active delivery city (e.g. `New York`, `San Francisco`), city switching, and loads available delivery regions from the backend.

---

### 4.9 Frontend API Service Layer

#### [`frontend/src/services/api.js`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/services/api.js)
- **Role**: Centralized Axios Client & Service Exports.
- **Use**: Configures Axios instance with automatic JWT request interceptor (`Authorization: Bearer <token>`). Exports organized domain services:
  - `authService`
  - `restaurantService`
  - `recommendationService`
  - `addressService`
  - `orderService`
  - `ownerService`
  - `adminService`

---

### 4.10 Frontend Reusable Common Components

#### [`frontend/src/components/common/Navbar.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/Navbar.jsx)
- **Role**: Main Navigation Header.
- **Use**: Features brand logo, city location picker dropdown, navigation links, **"✨ What to Eat?" AI button**, real-time cart badge counter, user profile dropdown, role portal links, and logout trigger.

#### [`frontend/src/components/common/Footer.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/Footer.jsx)
- **Role**: Site-wide Footer.
- **Use**: Displays brand mission, platform links, popular cuisines, restaurant partner links, and copyright info.

#### [`frontend/src/components/common/SearchBarWithSuggestions.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/SearchBarWithSuggestions.jsx)
- **Role**: Predictive Search Bar with Auto-Suggestions.
- **Use**: Provides real-time predictive search across restaurants and dishes, displays live dropdown results with thumbnails and ratings as user types, offers trending tags, and manages locally saved recent searches.

#### [`frontend/src/components/common/CuisineSlider.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/CuisineSlider.jsx)
- **Role**: Horizontal Cuisine Carousel.
- **Use**: Horizontal scrolling slider with food icons (Pizza, Burgers, Indian, Pasta, Biryani, Asian, Desserts) with desktop left/right arrow buttons and mobile gesture scrolling.

#### [`frontend/src/components/common/Skeleton.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/Skeleton.jsx)
- **Role**: Pulsing Skeleton Loaders.
- **Use**: Exports `RestaurantCardSkeleton`, `DishCardSkeleton`, and `DetailHeroSkeleton` for smooth, modern loading states without jarring content layout shifts.

#### [`frontend/src/components/common/EmptyState.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/EmptyState.jsx)
- **Role**: Illustrated Empty State Component.
- **Use**: Displays friendly graphics, helpful titles, informative descriptions, and primary CTA buttons when search results, carts, or order histories are empty.

#### [`frontend/src/components/common/MobileBottomNav.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/MobileBottomNav.jsx)
- **Role**: Native-Feel Mobile Bottom Navigation.
- **Use**: Fixed bottom navigation bar on mobile devices giving instant access to Home, Explore, Cart (with live counter), Orders, and Profile.

#### [`frontend/src/components/common/CartDrawer.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/CartDrawer.jsx)
- **Role**: Slide-over Shopping Cart Drawer.
- **Use**: Slides in from the right when the cart trigger is clicked, enabling users to modify dish quantities, inspect price breakdowns, and proceed directly to checkout.

#### [`frontend/src/components/common/Modal.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/Modal.jsx)
- **Role**: Reusable Accessible Modal Dialog.
- **Use**: Renders modal backdrops with smooth fade-in animations, ESC key listeners, outside click dismissal, and title headers.

#### [`frontend/src/components/common/Badge.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/Badge.jsx)
- **Role**: Status & Role Badges.
- **Use**: Exports `OrderStatusBadge` and `RoleBadge` with appropriate semantic colors (`PLACED` in blue, `PREPARING` in amber, `OUT_FOR_DELIVERY` in purple, `DELIVERED` in emerald, `CANCELLED` in rose).

#### [`frontend/src/components/common/RatingStars.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/RatingStars.jsx)
- **Role**: Star Rating & Review Rating Selector.
- **Use**: Renders 5-star displays for restaurants and interactive star selectors for submitting reviews.

#### [`frontend/src/components/common/ProtectedRoute.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/common/ProtectedRoute.jsx)
- **Role**: Client-side Role & Auth Route Shield.
- **Use**: Protects private routes from unauthenticated users (redirecting to `/login` with return state) and restricts specific routes to permitted roles (e.g. `RESTAURANT_OWNER` or `ADMIN`).

---

### 4.11 Frontend Customer Domain Components

#### [`frontend/src/components/customer/RestaurantCard.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/customer/RestaurantCard.jsx)
- **Role**: High-Fidelity Restaurant Card.
- **Use**: Displays restaurant food banner, dark gradient overlay, delivery distance in km, delivery time estimate, price tier (`$$`), star rating badge with review count, promotional tags, and interactive favorite heart toggle.

#### [`frontend/src/components/customer/DishCard.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/customer/DishCard.jsx)
- **Role**: Menu Dish Card.
- **Use**: Displays dish photo, vegetarian/non-vegetarian symbols, bestseller badges, price, description, tactile quantity incrementer (`+` / `-`), and special cooking instructions drawer.

#### [`frontend/src/components/customer/AddressModal.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/customer/AddressModal.jsx)
- **Role**: Add / Edit Delivery Address Modal.
- **Use**: Form modal allowing customers to enter street address, city, state, postal code, delivery instructions (e.g. "Leave with doorman"), and set as default.

#### [`frontend/src/components/customer/ReviewModal.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/customer/ReviewModal.jsx)
- **Role**: Order Rating & Review Modal.
- **Use**: Allows customers to select 1-to-5 stars, write feedback comments, and submit reviews for delivered orders.

---

### 4.12 Frontend Restaurant Owner Components

#### [`frontend/src/components/owner/OwnerSidebar.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/owner/OwnerSidebar.jsx)
- **Role**: Restaurant Owner Portal Sidebar.
- **Use**: Navigation links for Dashboard, Menu Management, Order Fulfillment, and includes a prominent **Store Online / Offline (Accepting Orders vs. Closed)** master toggle switch.

#### [`frontend/src/components/owner/MenuItemModal.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/owner/MenuItemModal.jsx)
- **Role**: Add / Edit Dish Modal.
- **Use**: Form modal allowing restaurant owners to add new dishes or edit existing dishes (name, category, price, description, photo URL, vegetarian flag, and featured flag).

---

### 4.13 Frontend Administrator Components

#### [`frontend/src/components/admin/AdminSidebar.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/components/admin/AdminSidebar.jsx)
- **Role**: Administrator Portal Sidebar.
- **Use**: Navigation links for Overview Analytics, User Management, Restaurant Moderation, and Global Order Analytics.

---

### 4.14 Frontend Customer Pages

#### [`frontend/src/pages/customer/Home.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/Home.jsx)
- **Role**: Landing & Discovery Home Page.
- **Use**: Features hero search with integrated auto-suggestions, **AI Meal Decision Engine banner**, interactive cuisine slider, top-rated restaurants grid with skeleton loaders, value props, and welcome promotional offer.

#### [`frontend/src/pages/customer/Login.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/Login.jsx) & [`Register.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/Register.jsx)
- **Role**: User Authentication Pages.
- **Use**: Secure forms with client-side validation and **1-Click Quick Demo Sign-In buttons** to instantly test Customer, Restaurant Owner, and Admin personas without manual entry.

#### [`frontend/src/pages/customer/WhatToEat.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/WhatToEat.jsx)
- **Role**: "What Should I Eat?" AI Food Recommendation Page.
- **Use**: Interactive decision tool where customers select their budget slider, current mood (Comfort Food, Healthy, Feast, Quick Bite, Cozy, Sweet Tooth), dietary requirements (Veg / Non-Veg), cuisine style, and spice level. Returns scored dish recommendations with **personalized AI reasoning explanations** and direct "+ Add to Basket" actions.

#### [`frontend/src/pages/customer/RestaurantListing.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/RestaurantListing.jsx)
- **Role**: Restaurant Catalog & Discovery Page.
- **Use**: Comprehensive search & filtering interface with cuisine slider, distance filters (`< 2 km`, `< 5 km`), delivery time filters, star rating filters ($4.5\star, 4.0\star, 3.5\star$), pure veg filter, free delivery filter, and multi-sorting.

#### [`frontend/src/pages/customer/RestaurantDetails.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/RestaurantDetails.jsx)
- **Role**: Restaurant Profile & Menu Page.
- **Use**: Hero banner with delivery metrics, category sticky navigation bar, in-menu dish search, veg-only toggle, dish cards with cooking notes, customer review cards with owner replies, and multi-restaurant conflict modal.

#### [`frontend/src/pages/customer/Menu.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/Menu.jsx)
- **Role**: Dedicated Dish Explorer Page.
- **Use**: Allows customers to browse all available dishes across all partner restaurants with search and category filtering.

#### [`frontend/src/pages/customer/Cart.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/Cart.jsx)
- **Role**: Full-Page Shopping Cart.
- **Use**: Detailed order breakdown, quantity controls, cooking notes summary, billing calculation, and proceed to checkout CTA.

#### [`frontend/src/pages/customer/Checkout.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/Checkout.jsx)
- **Role**: Multi-Step Checkout Page.
- **Use**: Accordion checkout: 1. Saved Delivery Address picker + inline Add Address modal, 2. Delivery Scheduling (ASAP vs Later), 3. Delivery Rider Tip ($1, $2, $3, $5), 4. Promo code vouchers (`WELCOME50`, `FEAST20`), 5. Payment method (Card, UPI QR, Cash on Delivery). Triggers **confetti celebration explosion** upon order creation.

#### [`frontend/src/pages/customer/OrderTracking.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/OrderTracking.jsx)
- **Role**: Live Order Tracking Page.
- **Use**: Visual 5-stage delivery stepper (`Placed` $\to$ `Confirmed` $\to$ `Preparing` $\to$ `Out for Delivery` $\to$ `Delivered`), order cancellation (when placed), itemized receipt, and review rating trigger upon delivery.

#### [`frontend/src/pages/customer/OrderHistory.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/OrderHistory.jsx)
- **Role**: Customer Past Orders History Page.
- **Use**: Tabbed active vs. completed order list with live status badges, re-order buttons, and links to live order tracking.

#### [`frontend/src/pages/customer/Profile.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/customer/Profile.jsx)
- **Role**: User Profile & Saved Addresses Page.
- **Use**: Profile details manager and delivery address book with default address flags.

---

### 4.15 Frontend Restaurant Owner Pages

#### [`frontend/src/pages/owner/OwnerDashboard.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/owner/OwnerDashboard.jsx)
- **Role**: Restaurant Owner Analytics & Live Queue.
- **Use**: Displays today's revenue, active kitchen orders, menu dishes count, rating summary, and real-time incoming orders table.

#### [`frontend/src/pages/owner/MenuManagement.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/owner/MenuManagement.jsx)
- **Role**: Menu Catalog & Availability Manager.
- **Use**: Category creator and dish inventory table with real-time **In Stock / Unavailable** toggle switches and Add/Edit Dish modal.

#### [`frontend/src/pages/owner/OrderManagement.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/owner/OrderManagement.jsx)
- **Role**: Kitchen Order Fulfillment Pipeline.
- **Use**: Tabbed kitchen queue (`New Orders`, `Confirmed`, `Cooking`, `Out for Delivery`, `Completed`) with 1-click status advances (`Accept` $\to$ `Start Cooking` $\to$ `Dispatch` $\to$ `Confirm Delivered`).

---

### 4.16 Frontend Administrator Pages

#### [`frontend/src/pages/admin/AdminDashboard.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/admin/AdminDashboard.jsx)
- **Role**: Administrator Overview.
- **Use**: High-level KPI metrics (Total Platform Revenue, Total Orders, Active Users, Total Restaurants) and Top Restaurants Leaderboard.

#### [`frontend/src/pages/admin/UserManagement.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/admin/UserManagement.jsx)
- **Role**: User Account Moderation.
- **Use**: User listing with search, role filters (`Customer`, `Owner`, `Admin`), and account activation/deactivation controls.

#### [`frontend/src/pages/admin/RestaurantManagement.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/admin/RestaurantManagement.jsx)
- **Role**: Restaurant Partner Moderation.
- **Use**: Moderation queue to approve, suspend, or reactivate restaurant partner profiles.

#### [`frontend/src/pages/admin/OrderAnalytics.jsx`](file:///Users/anirudhshukla/Documents/food%20delivery/frontend/src/pages/admin/OrderAnalytics.jsx)
- **Role**: Global Order Audit & Analytics.
- **Use**: System-wide order audit table with search, status filters, payment status tags, and fulfillment timestamps.

---

## 5. API Endpoint Catalog & Payload Specifications

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register new user account |
| `POST` | `/api/auth/login` | Public | Log in and receive JWT token |
| `GET` | `/api/auth/me` | Customer/Owner/Admin | Retrieve authenticated user profile |
| `PUT` | `/api/auth/profile` | Customer/Owner/Admin | Update name, phone, or avatar |
| `GET` | `/api/restaurants` | Public | List & filter restaurants |
| `GET` | `/api/restaurants/locations` | Public | Get list of available cities |
| `GET` | `/api/restaurants/:id` | Public | Get single restaurant with categories & menu |
| `GET` | `/api/restaurants/:id/reviews`| Public | Get restaurant customer reviews |
| `POST` | `/api/recommendations` | Public | **AI Food Recommendation Engine** |
| `GET` | `/api/users/addresses` | Customer | Get saved delivery addresses |
| `POST` | `/api/users/addresses` | Customer | Add new saved address |
| `DELETE`| `/api/users/addresses/:id` | Customer | Delete saved address |
| `PATCH`| `/api/users/addresses/:id/default`| Customer | Set default delivery address |
| `POST` | `/api/orders` | Customer | Create checkout order |
| `GET` | `/api/orders` | Customer/Owner/Admin | Get order history |
| `GET` | `/api/orders/:id` | Customer/Owner/Admin | Get live order tracking details |
| `POST` | `/api/orders/:id/cancel` | Customer | Cancel order (when placed) |
| `POST` | `/api/reviews` | Customer | Submit 5-star order review |
| `GET` | `/api/owner/restaurant` | Owner/Admin | Get owner's restaurant profile |
| `PUT` | `/api/owner/restaurant` | Owner/Admin | Update owner's restaurant profile |
| `GET` | `/api/owner/categories` | Owner/Admin | Get menu categories |
| `POST` | `/api/owner/categories` | Owner/Admin | Create menu category |
| `GET` | `/api/owner/menu-items` | Owner/Admin | Get restaurant dishes list |
| `POST` | `/api/owner/menu-items` | Owner/Admin | Add new menu dish |
| `PUT` | `/api/owner/menu-items/:id` | Owner/Admin | Update menu dish details |
| `PATCH`| `/api/owner/menu-items/:id/availability`| Owner/Admin | Toggle In-Stock / Sold-Out |
| `DELETE`| `/api/owner/menu-items/:id` | Owner/Admin | Delete menu dish |
| `GET` | `/api/owner/orders` | Owner/Admin | Get kitchen order queue |
| `PATCH`| `/api/owner/orders/:id/status`| Owner/Admin | Update order status step |
| `POST` | `/api/owner/reviews/:id/reply`| Owner/Admin | Post response to review |
| `GET` | `/api/admin/analytics` | Admin | Get platform overview analytics |
| `GET` | `/api/admin/users` | Admin | Search & filter all users |
| `PATCH`| `/api/admin/users/:id/status`| Admin | Enable/disable user account |
| `GET` | `/api/admin/restaurants` | Admin | Moderation restaurant list |
| `PATCH`| `/api/admin/restaurants/:id/status`| Admin | Approve/Suspend restaurant |
| `GET` | `/api/admin/orders` | Admin | Global audit order log |

---

## 6. Step-by-Step Installation & Run Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MySQL** *(Optional)*: If MySQL is not running, the platform automatically utilizes its built-in in-memory sync engine.

### Quick Start Commands

1. **Install Dependencies**:
   ```bash
   # Install backend dependencies
   cd backend && npm install

   # Install frontend dependencies
   cd ../frontend && npm install
   ```

2. **Start the Application**:
   ```bash
   # From the root directory:
   # Terminal 1: Start Backend API Server
   npm run dev:backend
   # -> Runs on http://localhost:5005

   # Terminal 2: Start React Frontend
   npm run dev:frontend
   # -> Runs on http://localhost:5173
   ```

3. **Explore Demo Credentials**:
   On the login page (`http://localhost:5173/login`), click any of the **1-Click Quick Demo Login** buttons:
   - **Customer Persona**: `customer1@example.com` / `password123`
   - **Restaurant Owner Persona**: `mario@bistro.com` / `password123`
   - **Administrator Persona**: `admin@foodguide.com` / `password123`
