import { UtensilsCrossed, MapPin, Phone, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-12">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-extrabold text-white text-lg mb-2">
              <span className="w-8 h-8 rounded-xl bg-brand-500 flex items-center justify-center">
                <UtensilsCrossed size={15} className="text-white" />
              </span>
              Cari<span className="text-brand-400">Makan</span>
            </div>
            <p className="text-sm leading-relaxed">
              Platform pencarian & pemesanan makanan khas Indonesia. Dari Sabang sampai Merauke, semua ada di sini.
            </p>
          </div>
          {/* Links */}
          <div>
            <h4 className="font-bold text-white text-sm mb-3">Layanan</h4>
            <ul className="space-y-1.5 text-sm">
              {['Tentang Kami', 'Daftarkan Resto', 'Karir', 'Blog'].map(l => (
                <li key={l}><a href="#" className="hover:text-brand-400 transition">{l}</a></li>
              ))}
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h4 className="font-bold text-white text-sm mb-3">Kontak</h4>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2"><MapPin size={13} className="text-brand-400" /> Bandar Lampung, Indonesia</p>
              <p className="flex items-center gap-2"><Phone size={13} className="text-brand-400" /> 0800-1-CARIMAKAN</p>
            </div>
            <div className="flex gap-3 mt-4">
              {[Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-brand-500 transition">
                  <Icon size={14} className="text-gray-400" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} CariMakan. Tugas Praktikum React.js · Dibuat dengan ❤️ untuk Indonesia
        </div>
      </div>
    </footer>
  );
}
