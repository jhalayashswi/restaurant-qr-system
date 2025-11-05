
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import ProtectedRoute from './components/shared/ProtectedRoute';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CustomerMenuPage from './pages/CustomerMenuPage';
import StaffDashboardPage from './pages/StaffDashboardPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';
import CustomerCartPage from './pages/CustomerCartPage';
import CustomerOrderTrackingPage from './pages/CustomerOrderTrackingPage';
import PaymentPage from './pages/PaymentPage';
import CustomerDashboardPage from './pages/CustomerDashboardPage';

function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/t/:tableId" element={<CustomerMenuPage />} />
            <Route path="/cart" element={<CustomerCartPage />} />
            <Route path="/order/:orderId" element={<CustomerOrderTrackingPage />} />
            
            {/* Customer Routes */}
            <Route 
              path="/payment" 
              element={
                <ProtectedRoute roles={['customer']}>
                  <PaymentPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/customer/dashboard" 
              element={
                <ProtectedRoute roles={['customer']}>
                  <CustomerDashboardPage />
                </ProtectedRoute>
              } 
            />

            {/* Staff Routes */}
            <Route 
              path="/staff/dashboard" 
              element={
                <ProtectedRoute roles={['staff', 'admin']}>
                  <StaffDashboardPage />
                </ProtectedRoute>
              } 
            />

            {/* Admin Routes */}
            <Route 
              path="/admin/*" 
              element={
                <ProtectedRoute roles={['admin']}>
                  <AdminPage />
                </ProtectedRoute>
              }
            />

            {/* Default & Not Found */}
            <Route path="/" element={<Navigate to="/t/t1" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </HashRouter>
  );
}

export default App;
