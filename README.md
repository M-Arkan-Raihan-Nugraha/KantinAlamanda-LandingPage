# Kantin Alamanda Landing Page

Website sederhana Kantin Alamanda dengan React, TypeScript, Vite, dan Tailwind CSS.

Tagline: Enak, Bergizi, Terjangkau.

## Isi website

- Menu makanan, minuman, dan snack lengkap dengan foto, deskripsi, dan harga
- Filter kategori dan pencarian menu
- Ringkasan pesanan yang dikirim lewat WhatsApp
- Bagian pesanan Nasi Box dan Snack Box
- Lokasi dengan embed Google Maps dan kontak pemesanan

Lokasi: Area Kantin Utama, RS Rotinsulu, Jl. Bukit Jarian No. 40, Bandung.

Pemesanan WhatsApp: 0812-2494-8388.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

## Build produksi

```bash
npm run build
```

Hasil build ada di folder `dist` dan siap di-deploy, misalnya ke Vercel atau Netlify.

## Mengubah data

- Daftar menu, harga, alamat, dan nomor WhatsApp ada di `src/data/menu.ts`.
- Foto menu dan logo transparan ada di `src/assets/images.ts` sebagai data URI, supaya repositori bisa langsung di-deploy tanpa berkas gambar terpisah. Untuk mengganti foto, ganti nilai data URI pada kunci yang sesuai.
- Tampilan utama ada di `src/App.tsx`.
