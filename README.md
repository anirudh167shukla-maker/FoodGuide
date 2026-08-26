# FoodGuide 🍽️

FoodGuide is a modern, full-stack food discovery and delivery web application built with **React (Vite) + Tailwind CSS**, **Node.js + Express**, **MySQL Database**, **JWT Authentication**, and an **AI Meal Decision Engine ("What Should I Eat?")**.

---

## 📖 Complete Technical Documentation

For an exhaustive, file-by-file breakdown of every single file in this project, architecture flowcharts, database schemas, and API specifications, please refer to:

👉 [**Full System Documentation (DOCUMENTATION.md)**](./DOCUMENTATION.md)

---

## 🌟 Key Features

### 👤 Customer Experience
- **Restaurant Discovery**: Search by dish/cuisine keywords, filter by city, minimum star rating, delivery speed, and price range.
- **AI "What Should I Eat?"**: Personalized meal recommendation engine that analyzes budget, mood, dietary preferences, and spice tolerance with explanations.
- **Menu & Cart**: Visual dish cards, veg/non-veg indicators, special cooking notes, and single-restaurant cart conflict protection.
- **Checkout & Vouchers**: Saved addresses, ASAP vs scheduled delivery, rider tips, promo discounts (`WELCOME50`, `FEAST20`), and celebratory confetti.
- **Live Order Tracking**: Visual 5-stage progress timeline, cancellation, itemized receipts, and star review submission.

### 🍳 Restaurant Owner Portal
- **Dashboard & Store Toggle**: Revenue metrics, active orders, and instant **Store Online / Offline** master switch.
- **Menu Management**: Category organizing, Add/Edit dish modals, and real-time **In-Stock / Sold-Out** switches.
- **Order Fulfillment Pipeline**: Tabbed kitchen queue (`New Orders`, `Cooking`, `Dispatched`, `Delivered`) with 1-click status advances.
- **Review Replies**: Public response system to customer feedback.

### 🛡️ Administrator Panel
- **Overview Analytics**: System-wide revenue, total orders, active users, and top restaurants leaderboard.
- **User Moderation**: Filter, search, and enable/disable customer and owner accounts.
- **Restaurant Approval**: Moderation queue to approve or suspend partner kitchens.
- **Global Order Audit**: Complete system-wide transaction and fulfillment audit logs.

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

### 2. Start Backend & Frontend
```bash
# From the project root:
npm run dev:backend   # API runs on http://localhost:5005
npm run dev:frontend  # Web App runs on http://localhost:5173
```

### 3. Demo Login Credentials
Use the **1-Click Quick Demo Sign-In** buttons on `http://localhost:5173/login`:
- **Customer**: `customer1@example.com` / `password123`
- **Restaurant Owner**: `mario@bistro.com` / `password123`
- **Administrator**: `admin@foodguide.com` / `password123`
