# ☕ Warung Kopi API (Express.js)

REST API sederhana untuk pencatatan **menu** dan **pesanan** warung kopi, dibangun dengan Node.js & Express.js.

## 🎯 Masalah Bisnis

Warung Kopi "Kopi Senja" masih mencatat menu dan pesanan secara manual di buku tulis dan papan tulis. Akibatnya:

- Perubahan harga harus menghapus dan menulis ulang papan menu.
- Pesanan yang diteriakkan ke barista rawan salah dengar atau hilang.
- Perhitungan total pesanan sering keliru karena dihitung manual.

## 💡 Solusi Teknis

Sebuah REST API sebagai "sistem pusat" yang bisa dipakai kasir, barista, maupun aplikasi pemesanan:

- Pengelolaan menu (lihat & tambah).
- Pencatatan pesanan dengan **total harga dihitung otomatis oleh server** (tidak mempercayai input harga dari klien).
- **Validasi input** di setiap endpoint dengan status code HTTP yang tepat (`200`, `201`, `400`, `404`, `500`).
- Penanganan error terpusat, termasuk JSON rusak.

## 🧰 Tech Stack

- Node.js (LTS)
- Express.js
- Penyimpanan data in-memory (database dibahas di proyek berikutnya)

## 📡 Daftar Endpoint

| Method | Endpoint    | Fungsi                 | Status Sukses |
| ------ | ----------- | ---------------------- | ------------- |
| GET    | `/`         | Cek server hidup       | 200           |
| GET    | `/menu`     | Lihat semua menu       | 200           |
| GET    | `/menu/:id` | Lihat detail satu menu | 200           |
| POST   | `/menu`     | Tambah menu baru       | 201           |
| GET    | `/orders`   | Lihat semua pesanan    | 200           |
| POST   | `/orders`   | Buat pesanan baru      | 201           |

### Contoh Request & Response

**POST /orders**

```json
{ "menuId": 1, "jumlah": 2 }
```

Response `201`:

```json
{
  "id": 1,
  "menuId": 1,
  "namaMenu": "Kopi Susu",
  "jumlah": 2,
  "total": 36000
}
```

## 🚀 Cara Menjalankan

```bash
git clone https://github.com/iclysera/warung-kopi-api-express.git
cd warung-kopi-api-express
npm install
npm run dev
```

Server berjalan di `http://localhost:3000`.

## 🧪 Hasil Pengujian

| Skenario                           | Hasil                             |
| ---------------------------------- | --------------------------------- |
| Lihat menu                         | ✅ 200 + daftar menu              |
| Tambah menu valid                  | ✅ 201                            |
| Buat pesanan valid, total otomatis | ✅ 201 (`total` = harga × jumlah) |
| Pesan menu yang tidak ada          | ✅ 404                            |
| Jumlah negatif / harga bukan angka | ✅ 400                            |
| JSON rusak                         | ✅ 400                            |
| Endpoint tidak dikenal             | ✅ 404                            |

## ⚠️ Keterbatasan (Roadmap)

- Data hilang saat server restart (in-memory) → solusi: database PostgreSQL.
- Belum ada autentikasi, update, dan delete.

## 📚 Yang Saya Pelajari

HTTP request/response, REST routing, middleware, validasi input, status code, dan struktur proyek backend yang rapi.
