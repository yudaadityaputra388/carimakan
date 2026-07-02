# CariMakan 🍽️

Aplikasi Food Discovery berbasis React.js yang mengambil data resep makanan secara real-time dari [TheMealDB API](https://www.themealdb.com/api.php).

## Fitur (sesuai Lembar Penilaian)

1. **Struktur Proyek & Komponen** — folder modular: `components/` (Header, SearchBar, Footer, FoodCard), `pages/`, `context/`, `api/`.
2. **Props & State** — pencarian real-time menggunakan `useState` di `Home.jsx`, dikirim ke `SearchBar` lewat props.
3. **Integrasi API** — `useEffect` + `axios` mengambil data dari TheMealDB (`src/api/mealApi.js`), lengkap dengan loading state & error handling.
4. **Styling Tailwind CSS** — tampilan responsif (grid 1–4 kolom tergantung layar).
5. **Navigasi Multi-Halaman** — React Router untuk Home, Detail (`/food/:id` dengan `useParams`), dan Cart.
6. **Global State (Context API)** — `CartContext` mengelola keranjang, disinkronkan ke semua halaman + indikator jumlah item di Header, plus disimpan ke `localStorage`.
7. **Deployment** — siap deploy ke Vercel, sudah ada `vercel.json` agar SPA tidak 404 saat refresh di route selain `/`.
8. **Kode bersih** — diberi komentar pada bagian penting, mengikuti konvensi React (functional component + hooks).

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Build untuk Production

```bash
npm run build
npm run preview
```

## Deploy ke Vercel

1. Push project ini ke GitHub.
2. Import repo di [vercel.com](https://vercel.com/new).
3. Framework preset: **Vite**. Build command: `npm run build`. Output dir: `dist`.
4. File `vercel.json` sudah disertakan agar route seperti `/food/52772` atau `/cart` tidak 404 saat di-refresh langsung.

## Catatan

- `node_modules` tidak disertakan dalam paket ini — jalankan `npm install` terlebih dahulu sebelum `npm run dev` / `npm run build`.
- TheMealDB tidak menyediakan data harga, sehingga harga di aplikasi ini adalah simulasi yang konsisten per makanan (berdasarkan ID).
