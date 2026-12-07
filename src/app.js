const express = require("express");
const menuRoutes = require("./routes/menu");
const orderRoutes = require("./routes/orders");

const app = express();

// Middleware: agar Express bisa membaca body berformat JSON
app.use(express.json());

// Halaman cek kesehatan
app.get("/", (req, res) => {
  res.json({
    pesan:
      "Selamat datang di API Warung Kopi Senja ☕",
  });
});

// Pasang loket-loket
app.use("/menu", menuRoutes);
app.use("/orders", orderRoutes);

// Penanganan alamat yang tidak ada
app.use((req, res) => {
  res
    .status(404)
    .json({
      error:
        "endpoint tidak ditemukan",
    });
});

// Penanganan error tak terduga (JSON rusak, bug, dll.)
app.use((err, req, res, next) => {
  if (
    err.type ===
    "entity.parse.failed"
  ) {
    return res
      .status(400)
      .json({
        error:
          "format JSON tidak valid",
      });
  }
  console.error(err);
  res
    .status(500)
    .json({
      error:
        "terjadi kesalahan di server",
    });
});

module.exports = app;
