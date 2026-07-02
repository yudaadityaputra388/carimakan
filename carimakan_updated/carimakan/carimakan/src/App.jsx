import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import FoodDetail from './pages/FoodDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-cream">
            <Header />
            <main className="container mx-auto px-4 py-5 flex-1 max-w-6xl">
              <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Routes */}
                <Route path="/" element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                } />
                <Route path="/food/:id" element={
                  <ProtectedRoute>
                    <FoodDetail />
                  </ProtectedRoute>
                } />
                <Route path="/cart" element={
                  <ProtectedRoute>
                    <Cart />
                  </ProtectedRoute>
                } />

                {/* Admin Route — hanya bisa diakses akun dengan role admin */}
                <Route path="/admin" element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                } />

                {/* 404 Route */}
                <Route path="*" element={
                  <div className="text-center py-20">
                    <p className="text-6xl mb-4">🍽️</p>
                    <h2 className="text-2xl font-bold text-gray-700">404 — Halaman tidak ditemukan</h2>
                    <a href="/" className="mt-4 inline-block bg-brand-500 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-brand-600 transition text-sm">
                      Kembali ke Beranda
                    </a>
                  </div>
                } />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;