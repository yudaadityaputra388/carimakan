import axios from 'axios';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Daftar kategori resmi dari TheMealDB (dipakai juga di CategoryBar.jsx)
export const CATEGORY_LIST = [
  { key: 'Semua',         label: 'Semua',       emoji: '🍽️' },
  { key: 'Beef',          label: 'Beef',        emoji: '🥩' },
  { key: 'Chicken',       label: 'Chicken',     emoji: '🍗' },
  { key: 'Seafood',       label: 'Seafood',     emoji: '🦐' },
  { key: 'Pasta',         label: 'Pasta',       emoji: '🍝' },
  { key: 'Vegetarian',    label: 'Vegetarian',  emoji: '🥗' },
  { key: 'Vegan',         label: 'Vegan',       emoji: '🌱' },
  { key: 'Dessert',       label: 'Dessert',     emoji: '🍮' },
  { key: 'Breakfast',     label: 'Breakfast',   emoji: '🍳' },
  { key: 'Starter',       label: 'Starter',     emoji: '🥟' },
  { key: 'Side',          label: 'Side',        emoji: '🍟' },
  { key: 'Miscellaneous', label: 'Lainnya',     emoji: '🍲' },
];

// Hash sederhana dari id makanan, dipakai untuk membuat data pelengkap
// (rating, jarak, badge, dst) yang KONSISTEN per makanan — bukan acak tiap render.
const hashId = (id) => {
  let h = 0;
  const s = String(id);
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};

const DELIVERY_TIMES = ['15-25 menit', '20-30 menit', '25-35 menit', '30-40 menit'];

/**
 * Mengubah satu objek meal dari TheMealDB (search.php / filter.php / lookup.php)
 * menjadi bentuk yang dipakai komponen (FoodCard, FoodDetail, dst).
 */
const mapMeal = (meal, categoryHint) => {
  const id = meal.idMeal;
  const h = hashId(id);

  const ingredients = [];
  for (let i = 1; i <= 5; i++) {
    const ing = meal[`strIngredient${i}`];
    if (ing && ing.trim()) ingredients.push(ing.trim());
  }

  const badges = [];
  if (h % 7 === 0) badges.push('Terlaris');
  if (h % 5 === 0) badges.push('Favorit');
  if (h % 6 === 0) badges.push('Gratis Ongkir');

  const discount = h % 4 === 0 ? 10 + (h % 3) * 5 : 0;

  return {
    id,
    name: meal.strMeal,
    category: categoryHint || meal.strCategory || 'Miscellaneous',
    restaurant: `Dapur ${meal.strArea || 'Nusantara'}`,
    image: meal.strMealThumb,
    price: 15000 + (h % 10) * 5000,
    discount,
    rating: (3.5 + (h % 15) / 10).toFixed(1),
    reviews: 50 + (h % 5000),
    deliveryTime: DELIVERY_TIMES[h % DELIVERY_TIMES.length],
    distance: `${(0.5 + (h % 40) / 10).toFixed(1)} km`,
    badges,
    description: meal.strInstructions ? meal.strInstructions.slice(0, 220) + '...' : '',
    mainIngredients: ingredients,
    address: `Masakan khas ${meal.strArea || '-'}`,
    hours: '10:00 - 22:00',
  };
};

// ─────────────────────────────────────────────
// Menu custom milik admin (disimpan di localStorage)
// ─────────────────────────────────────────────
const CUSTOM_FOODS_KEY = 'carimakan_custom_foods';

/** Mengambil daftar makanan custom yang ditambahkan admin */
export const getCustomFoods = () => {
  try {
    const saved = localStorage.getItem(CUSTOM_FOODS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

/** Menambahkan makanan custom baru */
export const addCustomFood = (food) => {
  const current = getCustomFoods();
  const newFood = {
    id: `custom-${Date.now()}`,
    name: food.name,
    category: food.category || 'Miscellaneous',
    restaurant: food.restaurant || 'Warung CariMakan',
    image: food.image,
    price: Number(food.price) || 0,
    discount: 0,
    rating: '5.0',
    reviews: 0,
    deliveryTime: '15-25 menit',
    distance: '0.5 km',
    badges: ['Menu Warung'],
    description: food.description || '',
    mainIngredients: [],
    address: 'Ditambahkan oleh Admin',
    hours: '10:00 - 22:00',
    isCustom: true,
  };
  const updated = [...current, newFood];
  localStorage.setItem(CUSTOM_FOODS_KEY, JSON.stringify(updated));
  return newFood;
};

/** Menghapus makanan custom berdasarkan id */
export const deleteCustomFood = (id) => {
  const current = getCustomFoods();
  const updated = current.filter((f) => f.id !== id);
  localStorage.setItem(CUSTOM_FOODS_KEY, JSON.stringify(updated));
};

// ─────────────────────────────────────────────
// Data utama: TheMealDB (data asli, bukan lokal)
// ─────────────────────────────────────────────

/**
 * Mengambil daftar makanan dari TheMealDB, digabung dengan menu custom milik admin.
 * - Kalau kategori dipilih (bukan "Semua") -> pakai endpoint filter.php?c=
 * - Kalau tidak -> pakai endpoint search.php?s= (kosong = fallback "a")
 */
export const getFoods = async ({ query = '', category = 'Semua' } = {}) => {
  const trimmedQuery = query.trim().toLowerCase();

  if (category && category !== 'Semua') {
    const { data } = await axios.get(`${BASE_URL}/filter.php`, {
      params: { c: category },
      timeout: 10000,
    });
    const apiFoods = data.meals ? data.meals.map((m) => mapMeal(m, category)) : [];
    return apiFoods;
  }

  const keyword = trimmedQuery || 'a';
  const { data } = await axios.get(`${BASE_URL}/search.php`, {
    params: { s: keyword },
    timeout: 10000,
  });
  const apiFoods = data.meals ? data.meals.map((m) => mapMeal(m)) : [];

  // Gabungkan dengan menu custom milik warung (ditambahkan lewat Panel Admin)
  const customFoods = getCustomFoods().filter((f) =>
    f.name.toLowerCase().includes(trimmedQuery)
  );

  return [...customFoods, ...apiFoods];
};

/**
 * Mengambil detail satu makanan berdasarkan ID (lengkap: bahan & instruksi masak).
 * Mendukung juga ID makanan custom buatan admin.
 */
export const getFoodById = async (id) => {
  // Cek dulu apakah ini menu custom buatan admin
  if (String(id).startsWith('custom-')) {
    const found = getCustomFoods().find((f) => f.id === id);
    if (!found) throw new Error('Menu custom tidak ditemukan.');
    return found;
  }

  const { data } = await axios.get(`${BASE_URL}/lookup.php`, {
    params: { i: id },
    timeout: 10000,
  });
  if (!data.meals || data.meals.length === 0) {
    throw new Error('Makanan tidak ditemukan');
  }
  return mapMeal(data.meals[0]);
};

export default { getFoods, getFoodById, getCustomFoods, addCustomFood, deleteCustomFood };