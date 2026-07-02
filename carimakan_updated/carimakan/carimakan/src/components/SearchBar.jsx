import { Search } from 'lucide-react';

/**
 * SearchBar adalah komponen "dumb"/presentational.
 * State pencarian sebenarnya disimpan di komponen induk (Home.jsx)
 * lalu dikirim ke sini lewat props `value` & `onChange`
 * — ini adalah contoh komunikasi antar komponen via props.
 */
export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="relative max-w-2xl">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-400"
        size={20}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || 'Cari makanan...'}
        className="w-full pl-11 pr-4 py-3.5 rounded-2xl text-gray-800 bg-white shadow-lg shadow-brand-900/5 focus:ring-2 focus:ring-brand-300 outline-none placeholder:text-gray-400"
      />
    </div>
  );
}
