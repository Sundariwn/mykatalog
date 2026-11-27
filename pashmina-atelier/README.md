# Pashmina Atelier

Katalog B2C pashmina dengan dua kategori produk: viscose dan ceruty. Fitur meliputi pencarian, filter bahan, keranjang, ringkasan pesanan, dan pembentukan pesan WhatsApp.

## Jalankan lokal
Buka `index.html` di browser atau jalankan static server lokal.

## Konfigurasi sebelum dipublikasikan
- Ganti nomor WhatsApp toko melalui modal checkout. Format: `62` diikuti 8–13 digit tanpa tanda baca.
- Harga Rp45.000 (viscose) dan Rp35.000 (ceruty) adalah harga contoh; sesuaikan dengan harga toko.
- Pilihan warna yang ditampilkan juga contoh; sesuaikan dengan stok sebenarnya.
- Foto produk memakai URL gambar eksternal untuk contoh tampilan. Pastikan pemilik toko memiliki izin penggunaan foto sebelum produksi; lebih baik gunakan foto produk milik toko dan host secara lokal.

## Keamanan
- Render konten katalog memakai `textContent` dan DOM API, bukan `innerHTML`.
- Tidak ada API key, token, atau kredensial rahasia.
- `vercel.json` mengatur CSP, X-Frame-Options, X-Content-Type-Options, HSTS, Referrer-Policy, Permissions-Policy, COOP, dan CORP.
- Meta CSP menjadi fallback terbatas; header HTTP tetap diperlukan untuk perlindungan penuh.
- Vercel mengelola header `Server` di infrastrukturnya; proyek statis tidak dapat menjamin penghapusannya dari konfigurasi aplikasi.
