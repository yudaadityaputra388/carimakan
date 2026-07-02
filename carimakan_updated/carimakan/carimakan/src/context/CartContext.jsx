import { createContext, useContext, useEffect, useState } from 'react';

// 1. Buat context untuk cart
const CartContext = createContext();

const STORAGE_KEY = 'carimakan_cart';

/**
 * CartProvider membungkus seluruh aplikasi (lihat App.jsx) sehingga
 * state keranjang bisa diakses & disinkronkan dari halaman manapun
 * (Home, FoodDetail, Cart, Navbar) tanpa perlu "prop drilling".
 */
export const CartProvider = ({ children }) => {
  // Ambil cart dari localStorage saat pertama kali load,
  // supaya isi keranjang tidak hilang ketika halaman di-refresh.
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Setiap kali `items` berubah, simpan ke localStorage
  // agar tetap sinkron di semua halaman & reload.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // Tambah makanan ke keranjang. Jika sudah ada, qty-nya ditambah 1.
  const addToCart = (meal) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === meal.id);
      if (existing) {
        return prev.map((item) =>
          item.id === meal.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...meal, qty: 1 }];
    });
  };

  // Kurangi qty atau hapus item jika qty sudah 1
  const decreaseQty = (id) => {
    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setItems([]);

  // Total jumlah item (untuk indikator badge di Navbar/Header)
  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);

  // Total harga seluruh keranjang
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        decreaseQty,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook agar komponen lain cukup memanggil useCart()
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart harus dipakai di dalam <CartProvider>');
  }
  return context;
};

export default CartContext;
