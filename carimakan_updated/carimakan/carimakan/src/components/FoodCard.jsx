import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, ShoppingCart, Zap, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const formatPrice = (price) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

const BADGE_STYLES = {
  'Terlaris':    'bg-amber-500 text-white',
  'Favorit':     'bg-rose-500 text-white',
  'Promo':       'bg-brand-500 text-white',
  'Diskon':      'bg-green-500 text-white',
  'Gratis Ongkir': 'bg-blue-500 text-white',
  'Pedas':       'bg-orange-500 text-white',
};

/**
 * FoodCard — kartu makanan bergaya ShopeeFood/GrabFood.
 * Menampilkan semua info: gambar, badge, nama, resto,
 * rating, ulasan, harga, estimasi, jarak.
 */
export default function FoodCard({ food, horizontal = false }) {
  const { addToCart } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(food);
  };

  const discountedPrice = food.discount
    ? Math.round(food.price * (1 - food.discount / 100))
    : null;

  if (horizontal) {
    return (
      <Link to={`/food/${food.id}`} className="group animate-fade-in flex-shrink-0 w-44 block">
        <div className="food-card bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-full">
          <div className="relative h-32 overflow-hidden">
            <img src={food.image} alt={food.name} loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              onError={(e) => { e.target.src = 'https://placehold.co/400x300/f8615f/ffffff?text=🍽️'; }} />
            {food.badges?.[0] && (
              <span className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${BADGE_STYLES[food.badges[0]] || 'bg-gray-600 text-white'}`}>
                {food.badges[0]}
              </span>
            )}
            {food.discount && (
              <span className="absolute bottom-2 right-2 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                -{food.discount}%
              </span>
            )}
          </div>
          <div className="p-2.5">
            <p className="font-semibold text-xs text-gray-800 line-clamp-1 mb-0.5">{food.name}</p>
            <p className="text-[10px] text-gray-400 line-clamp-1 mb-1">{food.restaurant}</p>
            <div className="flex items-center gap-1 mb-1.5">
              <Star size={10} className="text-amber-400 fill-amber-400" />
              <span className="text-[10px] font-semibold text-gray-700">{food.rating}</span>
              <span className="text-[9px] text-gray-400">({food.reviews >= 1000 ? (food.reviews/1000).toFixed(1)+'rb' : food.reviews})</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                {discountedPrice ? (
                  <>
                    <p className="text-[10px] text-gray-400 line-through">{formatPrice(food.price)}</p>
                    <p className="text-xs font-bold text-brand-600">{formatPrice(discountedPrice)}</p>
                  </>
                ) : (
                  <p className="text-xs font-bold text-brand-600">{formatPrice(food.price)}</p>
                )}
              </div>
              <button onClick={handleAdd}
                className="w-7 h-7 bg-brand-500 text-white rounded-full flex items-center justify-center hover:bg-brand-600 transition shadow-sm">
                <ShoppingCart size={12} />
              </button>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/food/${food.id}`} className="group animate-fade-in block">
      <div className="food-card bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img src={food.image} alt={food.name} loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            onError={(e) => { e.target.src = 'https://placehold.co/400x300/f8615f/ffffff?text=🍽️'; }} />

          {/* Badges top-left */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {food.badges?.slice(0, 2).map((b) => (
              <span key={b} className={`text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm ${BADGE_STYLES[b] || 'bg-gray-600 text-white'}`}>
                {b}
              </span>
            ))}
          </div>

          {/* Discount badge */}
          {food.discount && (
            <div className="absolute top-2 right-2 bg-green-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-lg shadow">
              -{food.discount}%
            </div>
          )}

          {/* Gratis Ongkir */}
          {food.badges?.includes('Gratis Ongkir') && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-600/80 to-transparent px-2 py-1.5">
              <span className="text-white text-[10px] font-bold flex items-center gap-1">
                <Zap size={10} /> Gratis Ongkir
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3 flex-1 flex flex-col gap-1.5">
          <h3 className="font-bold text-sm text-gray-900 line-clamp-1">{food.name}</h3>
          <p className="text-xs text-gray-500 line-clamp-1">{food.restaurant}</p>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs font-bold text-gray-800">{food.rating}</span>
            <span className="text-xs text-gray-400">
              ({food.reviews >= 1000 ? (food.reviews / 1000).toFixed(1) + 'rb' : food.reviews} Ulasan)
            </span>
          </div>

          {/* Delivery info */}
          <div className="flex items-center gap-3 text-[11px] text-gray-400">
            <span className="flex items-center gap-1"><Clock size={10} />{food.deliveryTime}</span>
            <span className="flex items-center gap-1"><MapPin size={10} />{food.distance}</span>
          </div>

          {/* Price + Add btn */}
          <div className="flex items-center justify-between mt-auto pt-1.5 border-t border-gray-50">
            <div>
              {discountedPrice ? (
                <>
                  <p className="text-[10px] text-gray-400 line-through">{formatPrice(food.price)}</p>
                  <p className="text-sm font-extrabold text-brand-600">{formatPrice(discountedPrice)}</p>
                </>
              ) : (
                <p className="text-sm font-extrabold text-brand-600">{formatPrice(food.price)}</p>
              )}
            </div>
            <button onClick={handleAdd}
              className="flex items-center gap-1.5 bg-brand-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-brand-600 active:scale-95 transition shadow-sm shadow-brand-500/30">
              <ShoppingCart size={13} />
              Tambah
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
