import { useState, useEffect } from 'react';
import { Users, ClipboardList, ShieldCheck, Clock, CheckCircle2, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getOrders, updateOrderStatus } from '../api/orderApi';

const formatPrice = (p) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(p);

const STATUS_OPTIONS = ['Menunggu Konfirmasi', 'Diproses', 'Diantar', 'Selesai'];

const statusColor = {
  'Menunggu Konfirmasi': 'bg-yellow-100 text-yellow-700',
  'Diproses': 'bg-blue-100 text-blue-700',
  'Diantar': 'bg-purple-100 text-purple-700',
  'Selesai': 'bg-green-100 text-green-700',
};

export default function AdminDashboard() {
  const { user, users } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  const handleStatusChange = (orderId, status) => {
    updateOrderStatus(orderId, status);
    setOrders(getOrders());
  };

  const pendingCount = orders.filter((o) => o.status === 'Menunggu Konfirmasi').length;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex items-center gap-2 mb-6">
        <ShieldCheck className="text-brand-500" size={22} />
        <h1 className="text-xl font-extrabold text-gray-800">Panel Admin</h1>
      </div>
      <p className="text-sm text-gray-500 mb-8">
        Selamat datang, <span className="font-bold">{user?.fullName}</span>. Pantau dan kelola pesanan yang masuk dari pelanggan.
      </p>

      {/* Statistik Ringkas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500">
            <Package size={20} />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-800">{orders.length}</p>
            <p className="text-xs text-gray-400 font-medium">Total pesanan masuk</p>
          </div>
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-11 h-11 rounded-xl bg-yellow-50 flex items-center justify-center text-yellow-600">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-800">{pendingCount}</p>
            <p className="text-xs text-gray-400 font-medium">Menunggu konfirmasi</p>
          </div>
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500">
            <Users size={20} />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-800">{users.length}</p>
            <p className="text-xs text-gray-400 font-medium">Total pengguna terdaftar</p>
          </div>
        </div>
      </div>

      {/* Daftar Pesanan */}
      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
        <h2 className="font-bold text-sm text-gray-700 mb-4 flex items-center gap-2">
          <ClipboardList size={16} className="text-brand-500" /> Daftar Pesanan Masuk
        </h2>

        {orders.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-4xl mb-2">📭</p>
            <p className="text-xs text-gray-400">Belum ada pesanan yang masuk dari pelanggan.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="border border-gray-100 rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div>
                    <p className="text-xs font-bold text-gray-800">{order.id}</p>
                    <p className="text-[11px] text-gray-400">
                      {order.customerName} (@{order.username}) &middot;{' '}
                      {new Date(order.createdAt).toLocaleString('id-ID', {
                        day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${statusColor[order.status]}`}>
                    {order.status}
                  </span>
                </div>

                <ul className="text-xs text-gray-600 mb-3 space-y-0.5">
                  {order.items.map((it, idx) => (
                    <li key={idx}>
                      {it.qty}× {it.name}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between">
                  <p className="text-sm font-extrabold text-brand-600">{formatPrice(order.grandTotal)}</p>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 outline-none focus:ring-2 focus:ring-brand-300"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}