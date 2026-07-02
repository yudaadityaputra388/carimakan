import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, UtensilsCrossed, MapPin, Search, ChevronDown, Bell, LogOut, User as UserIcon, Mail, Phone, X, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

/**
 * Header — sticky navbar bergaya GrabFood/ShopeeFood.
 * Menampilkan lokasi, search, badge keranjang, dan profil pengguna.
 */
export default function Header() {
  const { totalItems } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/?q=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  return (
    <>
      <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
        {/* ── Top bar: logo · location · actions ── */}
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 h-14">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-1.5 font-extrabold text-lg shrink-0 mr-2">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 text-white flex items-center justify-center shadow-md shadow-brand-500/30">
                <UtensilsCrossed size={16} />
              </span>
              <span className="text-gray-900">
                Cari<span className="text-brand-500">Makan</span>
              </span>
            </Link>

            {/* Location pill */}
            <button className="hidden sm:flex items-center gap-1 text-sm text-gray-600 hover:text-brand-500 transition shrink-0">
              <MapPin size={14} className="text-brand-500" />
              <span className="font-medium">Bandar Lampung</span>
              <ChevronDown size={13} className="text-gray-400" />
            </button>

            {/* Search bar (desktop) */}
            <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:block">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder="Cari makanan, restoran..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-gray-100 text-sm focus:bg-white focus:ring-2 focus:ring-brand-300 outline-none transition placeholder:text-gray-400"
                />
              </div>
            </form>

            {/* Right actions */}
            <div className="ml-auto flex items-center gap-3">
              <button className="hidden sm:flex w-9 h-9 rounded-full bg-gray-100 items-center justify-center text-gray-500 hover:bg-brand-50 hover:text-brand-500 transition">
                <Bell size={17} />
              </button>
              
              <Link
                to="/cart"
                className="relative flex items-center gap-2 bg-brand-500 text-white px-3.5 py-2 rounded-xl text-sm font-semibold hover:bg-brand-600 transition shadow-sm shadow-brand-500/30"
              >
                <ShoppingCart size={16} />
                <span className="hidden sm:inline">Keranjang</span>
                {totalItems > 0 && (
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white text-brand-600 text-[11px] font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Profile Menu Dropdown */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-1.5 hover:bg-gray-50 px-2 py-1.5 rounded-xl transition outline-none border border-transparent hover:border-gray-100"
                  >
                    <img
                      src={user.avatar}
                      alt={user.fullName}
                      className="w-8 h-8 rounded-xl object-cover border border-brand-200"
                      onError={(e) => {
                        e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.fullName)}`;
                      }}
                    />
                    <span className="hidden md:inline text-xs font-bold text-gray-700 max-w-[80px] truncate">
                      {user.fullName.split(' ')[0]}
                    </span>
                    <ChevronDown size={12} className="text-gray-400" />
                  </button>

                  {/* Dropdown Menu */}
                  {dropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                      <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-gray-100 py-2.5 z-20 animate-fade-in">
                        {/* Header */}
                        <div className="px-4 py-2 border-b border-gray-50 flex items-center gap-2.5">
                          <img
                            src={user.avatar}
                            alt={user.fullName}
                            className="w-9 h-9 rounded-lg object-cover border border-brand-100"
                          />
                          <div className="min-w-0">
                            <p className="font-extrabold text-xs text-gray-800 truncate leading-tight">{user.fullName}</p>
                            <p className="text-[10px] text-gray-400 truncate mt-0.5">@{user.username}</p>
                          </div>
                        </div>

                        {/* Items */}
                        <div className="p-1 space-y-0.5">
                          <button
                            onClick={() => {
                              setDropdownOpen(false);
                              setModalOpen(true);
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-gray-600 hover:bg-brand-50 hover:text-brand-500 transition text-left"
                          >
                            <UserIcon size={14} />
                            <span>Profil Saya</span>
                          </button>
                          {isAdmin && (
                            <button
                              onClick={() => {
                                setDropdownOpen(false);
                                navigate('/admin');
                              }}
                              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-gray-600 hover:bg-brand-50 hover:text-brand-500 transition text-left"
                            >
                              <ShieldCheck size={14} />
                              <span>Panel Admin</span>
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setDropdownOpen(false);
                              logout();
                              navigate('/login');
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-red-500 hover:bg-red-50 transition text-left"
                          >
                            <LogOut size={14} />
                            <span>Keluar</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="bg-brand-50 text-brand-500 border border-brand-100 px-3.5 py-2 rounded-xl text-sm font-bold hover:bg-brand-500 hover:text-white transition"
                >
                  Masuk
                </Link>
              )}
            </div>
          </div>

          {/* Search bar (mobile) */}
          <form onSubmit={handleSearch} className="pb-2 md:hidden">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Cari makanan, restoran..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-gray-100 text-sm focus:bg-white focus:ring-2 focus:ring-brand-300 outline-none transition placeholder:text-gray-400"
              />
            </div>
          </form>
        </div>
      </header>

      {/* Profile Details Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[9999] animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl border border-gray-100 overflow-hidden relative">
            {/* Header */}
            <div className="bg-gradient-to-br from-brand-500 to-brand-600 px-5 py-6 text-white relative text-center">
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-3 right-3 text-white/80 hover:text-white hover:bg-white/10 w-7 h-7 rounded-full flex items-center justify-center transition"
              >
                <X size={16} />
              </button>
              
              <img
                src={user?.avatar}
                alt={user?.fullName}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-md mx-auto mb-2"
                onError={(e) => {
                  e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user?.fullName || '')}`;
                }}
              />
              <h3 className="text-base font-extrabold">{user?.fullName}</h3>
              <p className="text-white/80 text-[11px]">@{user?.username}</p>
            </div>

            {/* Info Body */}
            <div className="p-5 space-y-3 bg-white">
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center text-brand-500 shrink-0">
                  <UserIcon size={14} />
                </div>
                <div>
                  <p className="text-[9px] font-bold text-gray-400 uppercase">Nama Lengkap</p>
                  <p className="text-xs font-bold text-gray-700">{user?.fullName}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center text-brand-500 shrink-0">
                  <Mail size={14} />
                </div>
                <div className="min-w-0">
                  <p className="text-[9px] font-bold text-gray-400 uppercase">Alamat Email</p>
                  <p className="text-xs font-bold text-gray-700 truncate">{user?.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center text-brand-500 shrink-0">
                  <Phone size={14} />
                </div>
                <div>
                  <p className="text-[9px] font-bold text-gray-400 uppercase">Nomor Handphone</p>
                  <p className="text-xs font-bold text-gray-700">{user?.phoneNumber}</p>
                </div>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="w-full bg-brand-500 text-white py-2.5 rounded-xl font-bold text-xs hover:bg-brand-600 transition shadow-lg shadow-brand-500/20 active:scale-[0.98] mt-3"
              >
                Tutup Profil
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}