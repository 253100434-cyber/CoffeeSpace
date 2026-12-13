# CoffeeSpace

Website booking meja coffee shop, dibuat dari desain Figma
(file `SKXnuFh1AnaWQ2SKQgA48f`). HTML/CSS/JS murni, tanpa proses build —
siap di-host di GitHub Pages.

## Preview lokal

```bash
cd coffeespace-website
python3 -m http.server 8000
# buka http://localhost:8000
```

Atau buka `index.html` langsung di peramban, atau buka
`CoffeeSpace-preview.html` (satu file, CSS/JS/foto sudah tertanam).

## Isi

- `index.html` — kerangka halaman & navigasi
- `styles.css` — gaya visual mengikuti desain (krem `#f8f5f0`, cokelat `#63432f`, Inter)
- `app.js` — data contoh, routing hash, alur booking, akun mock (localStorage)
- `assets.js` — foto coffee shop dari desain Figma (tertanam sebagai data URI)
- `CoffeeSpace-preview.html` — preview satu file untuk dibagikan/dibuka langsung

## Alur booking

**Pilih Meja & View → Pesan Menu → Konfirmasi → Pembayaran → Berhasil**

1. **Pilih Meja & View** — ketuk meja di denah (dalam ruang A1–A6, luar ruang
   B1–B6) untuk melihat *view* dari meja itu (foto, deskripsi pemandangan,
   kapasitas, fasilitas) sebelum memilih. Meja penuh tetap bisa diintip
   view-nya. Galeri view juga ada di halaman Detail Coffee Shop.
2. **Pesan Makanan & Minuman** — menu berkategori (Kopi, Non-Kopi, Makanan,
   Camilan & Dessert) dengan harga Rupiah, tombol +/−, catatan pesanan, dan
   subtotal. Bisa dilewati dengan tombol "Pesan nanti di tempat".
3. **Konfirmasi** — ringkasan meja + view terpilih, pesanan menu, data
   pemesan, dan rincian biaya.
4. **Metode Pembayaran** — QRIS (QR contoh), e-wallet (GoPay/OVO/DANA),
   Virtual Account (BCA/BRI/Mandiri), kartu debit/kredit (demo), atau bayar
   di tempat. Rincian: deposit booking meja Rp10.000 + subtotal menu +
   pajak PB1 10% dari menu = total. Deposit dipotong dari tagihan di tempat.
5. **Booking Berhasil / Booking Saya / Riwayat** — menampilkan view meja,
   item pesanan, total, metode pembayaran, dan status (Lunas / Bayar di
   tempat), tersimpan di `localStorage`.

## Catatan

- Data coffee shop, menu, harga, dan ketersediaan meja masih contoh (mock).
- **Pembayaran hanya simulasi front-end** — tidak ada transaksi sungguhan,
  QR/VA hanya contoh, dan nomor kartu tidak pernah disimpan (hanya 4 digit
  terakhir sebagai label). Jangan masukkan nomor kartu asli.
- Booking dan akun tersimpan di `localStorage` peramban, belum ada backend.
- Belum dipush ke GitHub — ini preview lokal.
