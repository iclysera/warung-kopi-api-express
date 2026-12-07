const express = require("express");
const store = require("../data/store");

const router = express.Router();

// GET /menu → lihat semua menu
router.get("/", (req, res) => {
  res.status(200).json(store.menu);
});

// POST /menu → tambah menu baru
router.post("/", (req, res) => {
  const { nama, harga } = req.body;

  if (
    typeof nama !== "string" ||
    nama.trim() === ""
  ) {
    return res
      .status(400)
      .json({
        error:
          "nama wajib diisi (teks)",
      });
  }
  if (
    typeof harga !== "number" ||
    harga <= 0
  ) {
    return res
      .status(400)
      .json({
        error:
          "harga wajib berupa angka > 0",
      });
  }

  const menuBaru = {
    id: store.generateMenuId(),
    nama: nama.trim(),
    harga,
  };
  store.menu.push(menuBaru);

  res.status(201).json(menuBaru);
});

module.exports = router;
