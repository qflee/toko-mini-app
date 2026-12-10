// ============================================================
//  EDIT DI SINI SAJA — nama bisnis, WA, kategori, dan produk
//  Format harga: angka (Rupiah). WA: format internasional tanpa +
//  Contoh: 6281543202380
// ============================================================
const CONFIG = {
  businessName: "Toko Saya",
  tagline: "Pilih produk favoritmu, checkout langsung via WhatsApp",
  whatsapp: "6281234567890", // ganti nomor WA tujuan checkout
  currency: "Rp",

  categories: ["Semua", "Makanan", "Minuman", "Jasa", "Lainnya"],

  products: [
    { id: 1, name: "Contoh Produk A", category: "Makanan", price: 25000, desc: "Deskripsi singkat produk A.", icon: "🍰" },
    { id: 2, name: "Contoh Produk B", category: "Makanan", price: 35000, desc: "Deskripsi singkat produk B.", icon: "🍞" },
    { id: 3, name: "Es Teh Manis", category: "Minuman", price: 8000, desc: "Segar, disajikan dingin.", icon: "🧋" },
    { id: 4, name: "Kopi Susu", category: "Minuman", price: 15000, desc: "Kopi susu gula aren.", icon: "☕" },
    { id: 5, name: "Jasa Desain Logo", category: "Jasa", price: 150000, desc: "3 konsep + revisi 2x.", icon: "🎨" },
    { id: 6, name: "Jasa Konsultasi 1 Jam", category: "Jasa", price: 100000, desc: "Sesi online via chat/call.", icon: "💬" },
    { id: 7, name: "Produk Digital Ebook", category: "Lainnya", price: 49000, desc: "Dikirim via email setelah pembayaran.", icon: "📚" },
    { id: 8, name: "Paket Bundel Hemat", category: "Lainnya", price: 99000, desc: "Bundel beberapa produk sekaligus.", icon: "🎁" },
  ],
};
