const menu = [
  {
    id: 1,
    nama: "Kopi Susu",
    harga: 18000,
  },
  {
    id: 2,
    nama: "Teh Tarik",
    harga: 15000,
  },
];

const orders = [];

let nextMenuId = 3;
let nextOrderId = 1;

module.exports = {
  menu,
  orders,
  generateMenuId: () =>
    nextMenuId++,
  generateOrderId: () =>
    nextOrderId++,
};
