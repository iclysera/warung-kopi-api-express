const express = require("express");
const store = require("../data/store");

const router = express.Router();

// GET /orders → lihat semua pesanan
router.get("/", (req, res) => {
  res
    .status(200)
    .json(store.orders);
});

// POST /orders → buat pesanan baru
router.post("/", (req, res) => {
  const { menuId, jumlah } =
    req.body;

  if (!Number.isInteger(menuId)) {
    return res
      .status(400)
      .json({
        error:
          "menuId wajib berupa bilangan bulat",
      });
  }
  if (
    !Number.isInteger(jumlah) ||
    jumlah <= 0
  ) {
    return res
      .status(400)
      .json({
        error:
          "jumlah wajib berupa bilangan bulat > 0",
      });
  }

  const item = store.menu.find(
    (m) => m.id === menuId,
  );
  if (!item) {
    return res
      .status(404)
      .json({
        error: `menu dengan id ${menuId} tidak ditemukan`,
      });
  }

  const pesananBaru = {
    id: store.generateOrderId(),
    menuId,
    namaMenu: item.nama,
    jumlah,
    total: item.harga * jumlah,
  };
  store.orders.push(pesananBaru);

  res
    .status(201)
    .json(pesananBaru);
});

module.exports = router;
