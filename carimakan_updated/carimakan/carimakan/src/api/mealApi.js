import axios from 'axios';

// Base URL resmi TheMealDB (free tier, key "1")
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Instance axios khusus untuk request ke TheMealDB
const mealApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

/**
 * Mengubah satu objek "meal" mentah dari TheMealDB
 * menjadi bentuk yang lebih ringkas & enak dipakai komponen.
 */
const mapMeal = (meal) => {
  // Kumpulkan bahan + takaran (TheMealDB menyimpannya sebagai strIngredient1..20)
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim()) {
      ingredients.push({ name: name.trim(), measure: measure ? measure.trim() : '' });
    }
  }

  return {
    id: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory || 'Lainnya',
    area: meal.strArea || '-',
    image: meal.strMealThumb,
    instructions: meal.strInstructions,
    youtube: meal.strYoutube,
    ingredients,
    // TheMealDB tidak menyediakan harga, jadi kita buat harga simulasi
    // yang konsisten berdasarkan id makanan supaya tidak berubah-ubah.
    price: 15000 + (parseInt(meal.idMeal, 10) % 10) * 5000,
  };
};

/**
 * Mengambil daftar makanan.
 * - Jika `query` kosong -> ambil daftar makanan default (search huruf "a")
 *   karena TheMealDB tidak punya endpoint "list semua makanan".
 * - Jika `query` diisi -> search berdasarkan nama makanan (real-time search).
 */
export const getMeals = async (query = '') => {
  const keyword = query.trim() || 'a';
  const { data } = await mealApi.get('/search.php', {
    params: { s: keyword },
  });

  if (!data.meals) return [];
  return data.meals.map(mapMeal);
};

/**
 * Mengambil detail satu makanan berdasarkan ID.
 */
export const getMealById = async (id) => {
  const { data } = await mealApi.get('/lookup.php', {
    params: { i: id },
  });

  if (!data.meals || data.meals.length === 0) {
    throw new Error('Makanan tidak ditemukan');
  }
  return mapMeal(data.meals[0]);
};

export default mealApi;
