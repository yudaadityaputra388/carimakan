import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, ShoppingCart, Star, Clock, MapPin,
  Store, Calendar, ChefHat, Tag, Zap, CheckCircle2,
} from 'lucide-react';
import { getFoodById } from '../api/foodApi';
import { useCart } from '../context/CartContext';

const formatPrice = (p) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(p);

const BADGE_COLORS = {
  'Terlaris': 'bg-amber-100 text-amber-700 border-amber-200',
  'Favorit':  'bg-rose-100 text-rose-700 border-rose-200',
  'Promo':    'bg-brand-100 text-brand-700 border-brand-200',
  'Diskon':   'bg-green-100 text-green-700 border-green-200',
  'Gratis Ongkir': 'bg-blue-100 text-blue-700 border-blue-200',
  'Pedas':    'bg-orange-100 text-orange-700 border-orange-200',
};

/**
 * FoodDetail — halaman detail makanan Indonesia.
 * Menggunakan foodApi.js (getFoodById) dengan data dari foods.js.
 */
export default function FoodDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, items } = useCart();

  const [food, setFood]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [qty, setQty]         = useState(1);
  const [added, setAdded]     = useState(false);

  const cartItem = items.find((x) => x.id === id);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getFoodById(id)
      .then((data) => { if (mounted) setFood(data); })
      .catch(() => { if (mounted) setError('Detail makanan tidak ditemukan.'); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [id]);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(food);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="skeleton h-64 rounded-3xl w-full" />
        <div className="skeleton h-6 rounded w-2/3" />
        <div className="skeleton h-4 rounded w-1/3" />
        <div className="skeleton h-10 rounded-2xl w-full" />
      </div>
    );
  }

  if (error || !food) {
    return (
      <div className="text-center py-16 bg-white rounded-3xl shadow-sm border border-gray-100">
        <p className="text-5xl mb-3">😔</p>
        <p className="text-gray-600 font-semibold">{error || 'Menu tidak ditemukan'}</p>
        <Link to="/" className="mt-4 inline-block bg-brand-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-600 transition">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const discountedPrice = food.discount
    ? Math.round(food.price * (1 - food.discount / 100))
    : null;

  return (
    <div className="animate-fade-in">
      {/* Back */}
      <button onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-brand-500 transition mb-4">
        <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm border border-gray-100">
          <ArrowLeft size={16} />
        </div>
        Kembali
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid md:grid-cols-2">

          {/* ── Image ─────────────────────────────── */}
          <div className="relative h-64 md:h-full min-h-[280px]">
            <img src={food.image} alt={food.name}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = 'https://placehold.co/600x400/f8615f/ffffff?text=🍽️'; }} />
            {/* Gradient overlay bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-wrap gap-1">
              {food.badges?.map((b) => (
                <span key={b} className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${BADGE_COLORS[b] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                  {b}
                </span>
              ))}
            </div>
            {food.discount && (
              <div className="absolute top-3 right-3 bg-green-500 text-white font-extrabold text-sm px-2.5 py-1 rounded-xl shadow">
                -{food.discount}%
              </div>
            )}
          </div>

          {/* ── Detail ────────────────────────────── */}
          <div className="p-5 md:p-7 flex flex-col gap-4">

            {/* Category tag */}
            <span className="inline-flex items-center gap-1 bg-brand-50 text-brand-600 text-xs font-bold px-3 py-1 rounded-full w-fit border border-brand-100">
              <Tag size={11} /> {food.category}
            </span>

            {/* Name */}
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 leading-tight">{food.name}</h1>
              <p className="text-gray-500 text-sm mt-0.5 flex items-center gap-1">
                <Store size={13} className="text-brand-400" />
                {food.restaurant}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-100">
                <Star size={14} className="text-amber-400 fill-amber-400" />
                <span className="font-extrabold text-sm text-gray-800">{food.rating}</span>
              </div>
              <span className="text-sm text-gray-500">
                {new Intl.NumberFormat('id-ID').format(food.reviews)} Ulasan
              </span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-2">
              {discountedPrice ? (
                <>
                  <span className="text-3xl font-extrabold text-brand-600">{formatPrice(discountedPrice)}</span>
                  <span className="text-base text-gray-400 line-through pb-0.5">{formatPrice(food.price)}</span>
                </>
              ) : (
                <span className="text-3xl font-extrabold text-brand-600">{formatPrice(food.price)}</span>
              )}
            </div>

            {/* Delivery info */}
            <div className="flex gap-3 flex-wrap">
              <InfoPill icon={<Clock size={13} />} text={food.deliveryTime} />
              <InfoPill icon={<MapPin size={13} />} text={food.distance} />
              {food.badges?.includes('Gratis Ongkir') && (
                <InfoPill icon={<Zap size={13} className="text-blue-500" />} text="Gratis Ongkir"
                  className="bg-blue-50 text-blue-700 border-blue-100" />
              )}
            </div>

            {/* Qty selector */}
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-gray-600">Jumlah:</span>
              <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-2 py-1">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-7 h-7 bg-white rounded-lg flex items-center justify-center font-bold text-gray-600 hover:bg-brand-50 hover:text-brand-500 transition shadow-sm text-lg">−</button>
                <span className="w-6 text-center font-bold text-gray-800">{qty}</span>
                <button onClick={() => setQty(q => q + 1)}
                  className="w-7 h-7 bg-white rounded-lg flex items-center justify-center font-bold text-gray-600 hover:bg-brand-50 hover:text-brand-500 transition shadow-sm text-lg">+</button>
              </div>
              {cartItem && (
                <span className="text-xs text-brand-500 font-semibold">
                  {cartItem.qty} item di keranjang
                </span>
              )}
            </div>

            {/* Add to cart */}
            <button onClick={handleAdd}
              className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition shadow-lg active:scale-[0.98] ${
                added
                  ? 'bg-green-500 text-white shadow-green-500/30'
                  : 'bg-brand-500 text-white shadow-brand-500/30 hover:bg-brand-600'
              }`}>
              {added ? <CheckCircle2 size={18} /> : <ShoppingCart size={18} />}
              {added ? 'Berhasil ditambahkan!' : `Tambah ke Keranjang — ${formatPrice((discountedPrice || food.price) * qty)}`}
            </button>
          </div>
        </div>

        {/* ── Bottom detail section ────────────────── */}
        <div className="border-t border-gray-100 grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">

          {/* Deskripsi + Bahan */}
          <div className="p-5 md:p-7 space-y-5">
            <div>
              <h3 className="font-extrabold text-gray-900 mb-2 flex items-center gap-2">
                <span className="w-6 h-6 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center text-sm">📝</span>
                Deskripsi
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{food.description}</p>
            </div>

            <div>
              <h3 className="font-extrabold text-gray-900 mb-2 flex items-center gap-2">
                <span className="w-6 h-6 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center text-sm">
                  <ChefHat size={13} />
                </span>
                Bahan Utama
              </h3>
              <div className="flex flex-wrap gap-2">
                {food.mainIngredients?.map((ing) => (
                  <span key={ing} className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Info restoran */}
          <div className="p-5 md:p-7 space-y-3">
            <h3 className="font-extrabold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-6 h-6 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center text-sm">🏪</span>
              Info Restoran
            </h3>
            <DetailRow icon={<Store size={14} />}    label="Restoran"  value={food.restaurant} />
            <DetailRow icon={<MapPin size={14} />}   label="Alamat"    value={food.address} />
            <DetailRow icon={<Calendar size={14} />} label="Jam Buka"  value={food.hours} />
            <DetailRow icon={<Clock size={14} />}    label="Estimasi"  value={food.deliveryTime} />
            <DetailRow icon={<MapPin size={14} />}   label="Jarak"     value={food.distance} />
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoPill({ icon, text, className = 'bg-gray-100 text-gray-600 border-gray-200' }) {
  return (
    <span className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${className}`}>
      {icon} {text}
    </span>
  );
}

function DetailRow({ icon, label, value }) {
  return (
    <div className="flex gap-2.5">
      <span className="text-brand-400 mt-0.5 shrink-0">{icon}</span>
      <div>
        <p className="text-[11px] text-gray-400 font-medium">{label}</p>
        <p className="text-sm text-gray-700 font-semibold">{value}</p>
      </div>
    </div>
  );
}
