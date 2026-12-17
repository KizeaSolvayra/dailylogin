# Website Daily Check-In — 17 Agustus

Landing page dan sistem daily check-in **11 hari** bertema kemerdekaan Indonesia untuk game indie offline di `itch.io`.

## Stack

- **Frontend:** React + Vite + Tailwind CSS + TanStack Query + React Router + `@fontsource` (`Anton`, `Work Sans`, `IBM Plex Mono`)
- **Backend:** Node.js + Express (berjalan lokal atau sebagai Vercel Function di `/api/index.js`)
- **Database:** MongoDB Atlas + Mongoose
- **Auth:** Google Identity Services (ID token diverifikasi di server) + sesi `httpOnly` JWT cookie

## Setup Lokal

1. Salin file `.env.example` menjadi `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Isi variabel di `.env`:
   - `MONGODB_URI`: connection string MongoDB Atlas (cluster development)
   - `JWT_SECRET`: string acak minimal 32 karakter
   - `GOOGLE_CLIENT_ID` & `VITE_GOOGLE_CLIENT_ID`: OAuth Client ID dari Google Cloud Console
   - `REWARD_CODE_DAY_3`, `REWARD_CODE_DAY_7`, `REWARD_CODE_DAY_11`: kode redeem untuk hari 3, 7, 11
   - `VITE_ITCH_IO_URL`: tautan resmi halaman game di itch.io
3. Instal dependensi root dan client:
   ```powershell
   npm install
   npm --prefix client install
   ```
4. Isi data reward awal ke MongoDB:
   ```powershell
   npm run seed
   ```
5. Jalankan server API dan Vite dev server bersamaan:
   ```powershell
   npm run dev
   ```

## Menjalankan Pengujian & Build

```powershell
# Unit test & API integration test (Vitest + Supertest + mongodb-memory-server)
npm test

# Build production frontend
npm run build
```

## Deploy ke Vercel

1. Hubungkan repository ke Vercel (satu project untuk frontend statis dan `/api/*` Vercel Function).
2. Tambahkan seluruh environment variable produksi di dashboard Vercel.
3. Pastikan di Google Cloud Console:
   - Origin `http://localhost:5173` dan domain produksi Vercel terdaftar pada **Authorized JavaScript origins**.
   - Status OAuth Consent Screen sudah diubah ke **Production**.
4. Jalankan `npm run seed` dengan `MONGODB_URI` produksi sekali sebelum peluncuran.
5. (Opsional) Letakkan video animasi background berdurasi ~30 detik (< 5 MB, 720p H.264) di `client/public/hero-bg.mp4`. Jika belum tersedia, website otomatis menampilkan poster `client/public/hero-poster.svg`.
