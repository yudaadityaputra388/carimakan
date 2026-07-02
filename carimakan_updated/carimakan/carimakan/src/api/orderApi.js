const ORDERS_KEY = 'carimakan_orders';

/** Mengambil seluruh pesanan yang masuk (terbaru di paling atas) */
export const getOrders = () => {
  try {
    const saved = localStorage.getItem(ORDERS_KEY);
    const orders = saved ? JSON.parse(saved) : [];
    return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch {
    return [];
  }
};

/** Menyimpan pesanan baru saat pelanggan melakukan checkout */
export const addOrder = ({ user, items, grandTotal }) => {
  const orders = getOrders();
  const newOrder = {
    id: `ORD-${Date.now()}`,
    customerName: user?.fullName || 'Tamu',
    username: user?.username || '-',
    items: items.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
    grandTotal,
    status: 'Menunggu Konfirmasi',
    createdAt: new Date().toISOString(),
  };
  const updated = [newOrder, ...orders];
  localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  return newOrder;
};

/** Admin mengubah status sebuah pesanan */
export const updateOrderStatus = (orderId, status) => {
  const orders = getOrders();
  const updated = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
  localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
};

export default { getOrders, addOrder, updateOrderStatus };