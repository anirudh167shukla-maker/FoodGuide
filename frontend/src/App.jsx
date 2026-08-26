import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { LocationProvider } from './context/LocationContext';

import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/common/CartDrawer';
import { MobileBottomNav } from './components/common/MobileBottomNav';
import { ProtectedRoute } from './components/common/ProtectedRoute';

// Customer Pages
import { Home } from './pages/customer/Home';
import { Login } from './pages/customer/Login';
import { Register } from './pages/customer/Register';
import { RestaurantListing } from './pages/customer/RestaurantListing';
import { RestaurantDetails } from './pages/customer/RestaurantDetails';
import { Menu } from './pages/customer/Menu';
import { Cart } from './pages/customer/Cart';
import { Checkout } from './pages/customer/Checkout';
import { OrderTracking } from './pages/customer/OrderTracking';
import { OrderHistory } from './pages/customer/OrderHistory';
import { Profile } from './pages/customer/Profile';
import { WhatToEat } from './pages/customer/WhatToEat';

// Restaurant Owner Pages
import { OwnerDashboard } from './pages/owner/OwnerDashboard';
import { MenuManagement } from './pages/owner/MenuManagement';
import { OrderManagement } from './pages/owner/OrderManagement';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { UserManagement } from './pages/admin/UserManagement';
import { RestaurantManagement } from './pages/admin/RestaurantManagement';
import { OrderAnalytics } from './pages/admin/OrderAnalytics';

export function App() {
  return (
    <Router>
      <AuthProvider>
        <LocationProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800 antialiased selection:bg-orange-500 selection:text-white">
              <Navbar />

              <div className="flex-1">
                <Routes>
                  {/* Public & Customer Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/restaurants" element={<RestaurantListing />} />
                  <Route path="/restaurant/:id" element={<RestaurantDetails />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/what-to-eat" element={<WhatToEat />} />
                  <Route path="/cart" element={<Cart />} />

                  {/* Customer Protected Routes */}
                  <Route
                    path="/checkout"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER', 'ADMIN']}>
                        <Checkout />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/orders"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER', 'ADMIN']}>
                        <OrderHistory />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/orders/:id"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER', 'RESTAURANT_OWNER', 'ADMIN']}>
                        <OrderTracking />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    }
                  />

                  {/* Restaurant Owner Portal */}
                  <Route
                    path="/owner/dashboard"
                    element={
                      <ProtectedRoute allowedRoles={['RESTAURANT_OWNER', 'ADMIN']}>
                        <OwnerDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/owner/menu"
                    element={
                      <ProtectedRoute allowedRoles={['RESTAURANT_OWNER', 'ADMIN']}>
                        <MenuManagement />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/owner/orders"
                    element={
                      <ProtectedRoute allowedRoles={['RESTAURANT_OWNER', 'ADMIN']}>
                        <OrderManagement />
                      </ProtectedRoute>
                    }
                  />

                  {/* Administrator Portal */}
                  <Route
                    path="/admin/dashboard"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/users"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <UserManagement />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/restaurants"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <RestaurantManagement />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/orders"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <OrderAnalytics />
                      </ProtectedRoute>
                    }
                  />

                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>

              <CartDrawer />
              <MobileBottomNav />
              <Footer />
            </div>
          </CartProvider>
        </LocationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
