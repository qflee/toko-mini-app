# Telegram Mini App — Multi-Purpose Store Template

Template toko/katalog serbaguna siap pakai untuk Telegram Mini App.

## Struktur File
- `config.js` — **Hanya perlu edit file ini**. Ganti nama toko, nomor WA, kategori, dan daftar produk (makanan, minuman, pakaian, jasa, ebook, dll).
- `index.html` — Halaman utama web app.
- `style.css` — Styling responsif, otomatis mengikuti tema warna Telegram (Light/Dark mode).
- `app.js` — Logika Telegram SDK (expand, MainButton, haptic, sendData) + keranjang belanja + checkout ke WhatsApp.

## Cara Deploy Gratis (Vercel / GitHub Pages / Cloudflare Pages)

### Opsi A: Vercel (Paling gampang)
1. Buat akun di [vercel.com](https://vercel.com).
2. Install Vercel CLI atau drag-and-drop folder ini ke Vercel dashboard.
3. Kamu akan dapat URL HTTPS, misalnya: `https://toko-kamu.vercel.app`.

### Opsi B: GitHub Pages
1. Push folder ini ke repository GitHub baru.
2. Buka repo -> **Settings** -> **Pages** -> Source: `main` branch.
3. URL otomatis aktif via HTTPS: `https://username.github.io/repo-name`.

## Sambungkan ke Telegram
1. Chat `@BotFather` di Telegram.
2. Buat bot baru (jika belum ada): `/newbot`.
3. Buat mini app: `/newapp` lalu pilih bot kamu.
4. Masukkan Title, Description, Upload photo/demo.
5. Saat diminta **URL Web App**, masukkan link HTTPS kamu (misal dari Vercel/GitHub Pages).
6. BotFather akan memberikan link direct Mini App: `https://t.me/botkamu/appkamu`.
