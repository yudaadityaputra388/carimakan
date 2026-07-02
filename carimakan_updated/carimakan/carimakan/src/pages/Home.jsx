import { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, AlertTriangle, ChevronRight, TrendingUp, Heart, Sparkles } from 'lucide-react';
import { getFoods } from '../api/foodApi';
import FoodCard from '../components/FoodCard';
import CategoryBar from '../components/CategoryBar';
import SearchBar from '../components/SearchBar';

/* ── Banner data ─────────────────────────────────────────── */
const BANNERS = [
  {
    id: 1,
    title: 'Gratis Ongkir Hari Ini!',
    subtitle: 'Min. belanja Rp20.000 untuk semua restoran pilihan',
    badge: '🎉 Promo Spesial',
    gradient: 'from-brand-500 via-brand-600 to-brand-700',
    emoji: '🛵',
    cta: 'Pesan Sekarang',
  },
  {
    id: 2,
    title: 'Diskon hingga 40%',
    subtitle: 'Nikmati makanan khas Indonesia dengan harga terbaik',
    badge: '🔥 Flash Sale',
    gradient: 'from-orange-500 via-accent-500 to-amber-500',
    emoji: '🍜',
    cta: 'Lihat Promo',
  },
  {
    id: 3,
    title: 'Menu Baru Tersedia!',
    subtitle: 'Coba Coto Makassar & Mie Aceh yang otentik',
    badge: '✨ Baru',
    gradient: 'from-purple-500 via-pink-500 to-brand-500',
    emoji: '🍲',
    cta: 'Cek Menu',
  },
];

/* ── Promo card data ─────────────────────────────────────── */
const PROMO_CARDS = [
  { id: 'p1', label: 'Cashback 20%',  desc: 'Untuk pembayaran dompet digital', color: 'bg-rose-50 border-rose-200',   icon: '💳', badge: 'HOT' },
  { id: 'p2', label: 'Gratis Ongkir', desc: 'Semua restoran radius 5 km',       color: 'bg-blue-50 border-blue-200',   icon: '🛵', badge: 'NEW' },
  { id: 'p3', label: 'Buy 1 Get 1',   desc: 'Pilihan menu terlaris siang ini',  color: 'bg-amber-50 border-amber-200', icon: '🎁', badge: 'TERBATAS' },
  { id: 'p4', label: 'Diskon Rp10rb', desc: 'Khusus pengguna baru hari ini',    color: 'bg-green-50 border-green-200', icon: '🏷️', badge: 'NEW' },
];

export default function Home() {
  const [searchParams] = useSearchParams();
  const [allFoods, setAllFoods]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [keyword, setKeyword]     = useState('');
  const [category, setCategory]   = useState('Semua');
  const [bannerIdx, setBannerIdx] = useState(0);
  const [inputVal, setInputVal]   = useState('');
  const bannerTimer = useRef(null);

  /* Sync URL search param → keyword state */
  useEffect(() => {
    const q = searchParams.get('q') || '';
    setKeyword(q);
    setInputVal(q);
  }, [searchParams]);

  /* Fetch foods whenever keyword / category changes */
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError('');
    const t = setTimeout(async () => {
      try {
        const data = await getFoods({ query: keyword, category });
        if (mounted) setAllFoods(data);
      } catch {
        if (mounted) setError('Gagal memuat data. Coba lagi.');
      } finally {
        if (mounted) setLoading(false);
      }
    }, 350);
    return () => { mounted = false; clearTimeout(t); };
  }, [keyword, category]);

  /* Auto-slide banner */
  useEffect(() => {
    bannerTimer.current = setInterval(() => {
      setBannerIdx((i) => (i + 1) % BANNERS.length);
    }, 4000);
    return () => clearInterval(bannerTimer.current);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setKeyword(inputVal);
    setCategory('Semua');
  };

  const handleSearchChange = (val) => {
    setInputVal(val);
    setKeyword(val);
  };

  /* Derived lists */
  const allFoodsBase = (() => {
    let f = allFoods;
    if (category !== 'Semua') f = f.filter(x => x.category === category);
    if (keyword) f = f.filter(x =>
      x.name.toLowerCase().includes(keyword.toLowerCase()) ||
      x.restaurant.toLowerCase().includes(keyword.toLowerCase()) ||
      x.category.toLowerCase().includes(keyword.toLowerCase())
    );
    return f;
  })();

  const terlaris  = allFoodsBase.filter(f => f.badges?.includes('Terlaris'));
  const favorit   = allFoodsBase.filter(f => f.badges?.includes('Favorit'));
  const promo     = allFoodsBase.filter(f => f.discount > 0);
  const rekomendasi = allFoodsBase.filter((_, i) => i % 3 === 0).slice(0, 8);
  const isSearching = keyword.trim() !== '' || category !== 'Semua';

  const banner = BANNERS[bannerIdx];

  return (
    <div className="pb-10">

      {/* ── Hero Banner Carousel ───────────────────── */}
      {!isSearching && (
        <section className="mb-5">
          <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${banner.gradient} p-6 md:p-8 min-h-[180px] flex items-center transition-all duration-500`}>
            {/* BG circles */}
            <div className="absolute right-0 top-0 w-52 h-52 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/4" />
            <div className="absolute right-10 bottom-0 w-28 h-28 bg-white/10 rounded-full translate-y-1/2" />

            {/* Big emoji */}
            <span className="absolute right-8 bottom-4 text-7xl opacity-80 animate-float select-none">
              {banner.emoji}
            </span>

            {/* Content */}
            <div className="relative z-10 max-w-xs">
              <span className="inline-block bg-white/20 backdrop-blur text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {banner.badge}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight mb-1.5">
                {banner.title}
              </h2>
              <p className="text-white/80 text-sm mb-4">{banner.subtitle}</p>
              <button className="bg-white text-gray-800 font-bold text-sm px-5 py-2 rounded-xl hover:bg-gray-100 transition shadow">
                {banner.cta}
              </button>
            </div>

            {/* Slide dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {BANNERS.map((_, i) => (
                <button key={i} onClick={() => setBannerIdx(i)}
                  className={`banner-dot ${i === bannerIdx ? 'active' : ''}`} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Search bar ───────────────────────────── */}
      <section className="mb-5">
        <form onSubmit={handleSearch}>
          <SearchBar
            value={inputVal}
            onChange={handleSearchChange}
            placeholder="Cari nasi goreng, soto, bakso..."
          />
        </form>
      </section>

      {/* ── Categories ───────────────────────────── */}
      <section className="mb-6">
        <CategoryBar active={category} onSelect={(k) => { setCategory(k); setKeyword(''); setInputVal(''); }} />
      </section>

      {/* ── Error ────────────────────────────────── */}
      {error && (
        <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-600 rounded-2xl p-4 mb-5">
          <AlertTriangle size={18} />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {/* ── Loading skeleton ─────────────────────── */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="skeleton h-44 w-full" />
              <div className="p-3 space-y-2">
                <div className="skeleton h-3 w-3/4 rounded" />
                <div className="skeleton h-2.5 w-1/2 rounded" />
                <div className="skeleton h-3 w-1/3 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : isSearching ? (
        /* ── SEARCH / FILTER RESULTS ── */
        <>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-gray-800">
              {keyword ? `Hasil: "${keyword}"` : `Kategori: ${category}`}
            </h2>
            <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
              {allFoodsBase.length} menu
            </span>
          </div>
          {allFoodsBase.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl shadow-sm border border-gray-100">
              <p className="text-5xl mb-3">🍽️</p>
              <h3 className="text-lg font-bold text-gray-700">Menu tidak ditemukan</h3>
              <p className="text-sm text-gray-400 mt-1">Coba kata kunci lain</p>
              <button onClick={() => { setKeyword(''); setInputVal(''); setCategory('Semua'); }}
                className="mt-4 bg-brand-500 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-brand-600 transition">
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {allFoodsBase.map((food) => <FoodCard key={food.id} food={food} />)}
            </div>
          )}
        </>
      ) : (
        /* ── HOME SECTIONS ─────────────────────── */
        <>
          {/* Promo spesial */}
          <section className="mb-7">
            <SectionHeader title="🏷️ Promo Spesial" />
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {PROMO_CARDS.map((p) => (
                <div key={p.id} className={`shrink-0 w-44 border rounded-2xl p-3 ${p.color} cursor-pointer hover:shadow-md transition-shadow`}>
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-3xl">{p.icon}</span>
                    <span className="text-[9px] font-extrabold bg-brand-500 text-white px-1.5 py-0.5 rounded-full animate-pulse-badge">
                      {p.badge}
                    </span>
                  </div>
                  <p className="font-bold text-sm text-gray-800">{p.label}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">{p.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Terlaris */}
          {terlaris.length > 0 && (
            <section className="mb-7">
              <SectionHeader title="🔥 Makanan Terlaris" count={terlaris.length}
                onMore={() => setCategory('Semua')} />
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {terlaris.map((f) => <FoodCard key={f.id} food={f} horizontal />)}
              </div>
            </section>
          )}

          {/* Favorit */}
          {favorit.length > 0 && (
            <section className="mb-7">
              <SectionHeader title="❤️ Makanan Favorit" count={favorit.length}
                onMore={() => setCategory('Semua')} />
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {favorit.map((f) => <FoodCard key={f.id} food={f} horizontal />)}
              </div>
            </section>
          )}

          {/* Promo diskon */}
          {promo.length > 0 && (
            <section className="mb-7">
              <SectionHeader title="💸 Lagi Ada Diskon" count={promo.length}
                onMore={() => setCategory('Semua')} />
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {promo.map((f) => <FoodCard key={f.id} food={f} horizontal />)}
              </div>
            </section>
          )}

          {/* Rekomendasi */}
          {rekomendasi.length > 0 && (
            <section className="mb-7">
              <SectionHeader title="✨ Rekomendasi untuk Anda" />
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {rekomendasi.map((f) => <FoodCard key={f.id} food={f} />)}
              </div>
            </section>
          )}

          {/* Semua makanan */}
          <section>
            <SectionHeader title="🍴 Semua Menu" count={allFoodsBase.length} />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {allFoodsBase.map((f) => <FoodCard key={f.id} food={f} />)}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

/* ── Section header helper ───────────────────────────────── */
function SectionHeader({ title, count, onMore }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-base font-extrabold text-gray-900">{title}
        {count !== undefined && (
          <span className="ml-2 text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
            {count}
          </span>
        )}
      </h2>
      {onMore && (
        <button onClick={onMore}
          className="flex items-center gap-0.5 text-xs font-semibold text-brand-500 hover:text-brand-600 transition">
          Lihat semua <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}
