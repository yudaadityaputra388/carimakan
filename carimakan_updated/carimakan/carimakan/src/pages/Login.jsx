import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Eye, EyeOff, UtensilsCrossed, AlertCircle, CheckCircle } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!emailOrUsername.trim()) {
      return setError('Email atau Username wajib diisi.');
    }
    if (!password) {
      return setError('Password wajib diisi.');
    }

    // Attempt login
    const res = login(emailOrUsername, password, rememberMe);

    if (!res.success) {
      setError(res.message);
    } else {
      setSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 1000);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    alert('Fitur Lupa Password: Kode reset password telah dikirim ke email terdaftar (Simulasi).');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-10 px-4">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-8 w-full max-w-md animate-fade-in">
        
        {/* Logo and Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 text-white flex items-center justify-center shadow-lg shadow-brand-500/30 mx-auto mb-3">
            <UtensilsCrossed size={24} />
          </div>
          <h2 className="text-2xl font-black text-gray-900">Masuk Akun</h2>
          <p className="text-gray-400 text-xs mt-1">Masuk untuk menikmati kuliner terbaik nusantara</p>
        </div>

        {/* Success Alert */}
        {success && (
          <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 rounded-2xl p-4 mb-4 text-xs font-semibold">
            <CheckCircle size={18} className="shrink-0 text-green-500" />
            <span>Login berhasil! Mengalihkan ke beranda...</span>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-600 rounded-2xl p-4 mb-4 text-xs font-semibold">
            <AlertCircle size={18} className="shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email or Username */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Email atau Username</label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={emailOrUsername}
                onChange={(e) => setEmailOrUsername(e.target.value)}
                placeholder="Email atau username anda"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-brand-300 outline-none transition placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-bold text-gray-700">Password</label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-[11px] font-bold text-brand-500 hover:underline outline-none"
              >
                Lupa Password?
              </button>
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ketik password anda"
                className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-brand-300 outline-none transition placeholder:text-gray-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="rememberMe"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 text-brand-500 border-gray-300 rounded focus:ring-brand-500 focus:ring-offset-0 cursor-pointer"
            />
            <label htmlFor="rememberMe" className="ml-2 text-xs font-bold text-gray-600 select-none cursor-pointer">
              Remember Me
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={success}
            className="w-full bg-brand-500 text-white py-3 rounded-2xl font-bold text-sm hover:bg-brand-600 transition shadow-lg shadow-brand-500/30 active:scale-[0.98] mt-2 disabled:opacity-50"
          >
            Masuk
          </button>
        </form>

        {/* Register Link */}
        <p className="text-center text-xs text-gray-500 mt-5">
          Belum punya akun?{' '}
          <Link to="/register" className="text-brand-500 font-bold hover:underline">
            Daftar sekarang
          </Link>
        </p>

      </div>
    </div>
  );
}
