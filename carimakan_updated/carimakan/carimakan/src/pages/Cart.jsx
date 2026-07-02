import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Truck, Tag, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { addOrder } from '../api/orderApi';

const formatPrice = (p) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(p);

/**
 * Cart — halaman keranjang bergaya ShopeeFood.
 */
export default function Cart() {
  const { items, addToCart, decreaseQty, removeFromCart, clearCart, totalPrice, totalItems } = useCart();
  const { user } = useAuth();
  const [checkedOut, setCheckedOut] = useState(false);
  const [promoCode, setPromoCode]   = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const discount = promoApplied ? Math.round(totalPrice * 0.1) : 0;
  const ongkir   = totalPrice >= 20000 ? 0 : 5000;
  const grandTotal = totalPrice - discount + ongkir;

  const handleCheckout = () => {
    addOrder({ user, items, grandTotal });
    setCheckedOut(true);
    setTimeout(() => { clearCart(); setCheckedOut(false); }, 3000);
  };

  const handlePromo = () => {
    if (promoCode.toUpperCase() === 'CARIMAKAN10') setPromoApplied(true);
  };

  if (checkedOut) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100 animate-fade-in">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-green-500" size={40} />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Pesanan Diterima! 🎉</h2>
        <p className="text-gray-500 text-sm mb-1">Estimasi tiba: <strong>20–35 menit</strong></p>
        <p className="text-xs text-gray-400">Kurir sedang dalam perjalanan ke lokasimu</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100 animate-fade-in">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-xl font-bold text-gray-700 mb-1">Keranjangmu masih kosong</h2>
        <p className="text-gray-400 text-sm mb-5">Yuk, temukan makanan favoritmu!</p>
        <Link to="/"
          className="inline-block bg-brand-500 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-brand-600 transition shadow-lg shadow-brand-500/30">
          Jelajahi Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <Link to="/" className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-sm border border-gray-100">
          <ArrowLeft size={16} className="text-gray-600" />
        </Link>
        <h1 className="text-xl font-extrabold text-gray-900">Keranjang</h1>
        <span className="bg-brand-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">{totalItems} item</span>
        <button onClick={clearCart} className="ml-auto text-xs text-gray-400 hover:text-red-500 transition font-medium">
          Hapus semua
        </button>
      </div>

      {/* Free shipping banner */}
      {totalPrice < 20000 ? (
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-3 mb-4 flex items-center gap-2">
          <Truck size={16} className="text-blue-500 shrink-0" />
          <p className="text-xs text-blue-700 font-medium">
            Tambah <strong>{formatPrice(20000 - totalPrice)}</strong> lagi untuk mendapatkan <strong>Gratis Ongkir!</strong>
          </p>
        </div>
      ) : (
        <div className="bg-green-50 border border-green-100 rounded-2xl p-3 mb-4 flex items-center gap-2">
          <CheckCircle size={16} className="text-green-500 shrink-0" />
          <p className="text-xs text-green-700 font-medium">Selamat! Kamu mendapatkan <strong>Gratis Ongkir</strong> 🎉</p>
        </div>
      )}

      {/* Items list */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-4">
        {items.map((item, idx) => (
          <div key={item.id} className={`flex gap-3 p-4 ${idx < items.length - 1 ? 'border-b border-gray-50' : ''}`}>
            <img src={item.image} alt={item.name}
              className="w-16 h-16 rounded-2xl object-cover shrink-0 border border-gray-100"
              onError={(e) => { e.target.src = 'https://placehold.co/80x80/f8615f/ffffff?text=🍽️'; }} />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-sm text-gray-900 line-clamp-1">{item.name}</h3>
              <p className="text-xs text-gray-400 mb-2">{item.restaurant}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-brand-600">
                  {formatPrice(item.price * item.qty)}
                </span>
                {/* Qty control */}
                <div className="flex items-center gap-2">
                  <button onClick={() => decreaseQty(item.id)}
                    className="w-7 h-7 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-brand-100 hover:text-brand-600 transition text-gray-600 font-bold">
                    <Minus size={13} />
                  </button>
                  <span className="w-6 text-center text-sm font-bold text-gray-800">{item.qty}</span>
                  <button onClick={() => addToCart(item)}
                    className="w-7 h-7 rounded-xl bg-brand-500 flex items-center justify-center hover:bg-brand-600 transition text-white">
                    <Plus size={13} />
                  </button>
                </div>
              </div>
            </div>
            <button onClick={() => removeFromCart(item.id)}
              className="self-start text-gray-300 hover:text-red-400 transition ml-1 mt-0.5">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Promo code */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-4 mb-4">
        <h3 className="font-bold text-sm text-gray-800 mb-2 flex items-center gap-1.5">
          <Tag size={14} className="text-brand-500" /> Kode Promo
        </h3>
        {promoApplied ? (
          <div className="flex items-center gap-2 text-green-600 text-sm font-semibold">
            <CheckCircle size={16} /> Kode CARIMAKAN10 berhasil diterapkan!
          </div>
        ) : (
          <div className="flex gap-2">
            <input type="text" value={promoCode} onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Masukkan kode promo (coba: CARIMAKAN10)"
              className="flex-1 px-3 py-2 bg-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-300 placeholder:text-gray-400" />
            <button onClick={handlePromo}
              className="bg-brand-500 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-brand-600 transition">
              Pakai
            </button>
          </div>
        )}
      </div>

      {/* Order summary */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-4 mb-4">
        <h3 className="font-bold text-sm text-gray-800 mb-3">Rincian Pembayaran</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal ({totalItems} item)</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-green-600 font-medium">
              <span>Diskon promo</span>
              <span>−{formatPrice(discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-gray-600">
            <span className="flex items-center gap-1">
              <Truck size={13} /> Ongkos kirim
            </span>
            <span className={ongkir === 0 ? 'text-green-600 font-medium' : ''}>
              {ongkir === 0 ? 'GRATIS' : formatPrice(ongkir)}
            </span>
          </div>
          <div className="border-t border-gray-100 pt-2 flex justify-between font-extrabold text-gray-900">
            <span>Total Pembayaran</span>
            <span className="text-brand-600 text-lg">{formatPrice(grandTotal)}</span>
          </div>
        </div>
      </div>

      {/* Checkout */}
      <button onClick={handleCheckout}
        className="w-full bg-brand-500 text-white py-4 rounded-2xl font-extrabold text-base hover:bg-brand-600 active:scale-[0.98] transition shadow-xl shadow-brand-500/30">
        Checkout — {formatPrice(grandTotal)}
      </button>
    </div>
  );
}