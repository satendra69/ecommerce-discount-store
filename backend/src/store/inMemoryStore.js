const { config } = require('../config');


 //In-memory store (no DB).
 //This is intentionally simple for the assignment requirements.

const store = {
  carts: new Map(), // userId -> [{ itemId, name, price, qty }]
  orders: [], // list of orders
  discount: {
    nthOrder: config.nthOrder,
    discountPercent: config.discountPercent,
    activeCode: null,
    isActive: false,
    codes: [], // [{ code, createdAt, usedAt: null|date, used: boolean }]
    totalDiscountAmount: 0,
  },
};

function resetStore() {
  store.carts = new Map();
  store.orders = [];
  store.discount.activeCode = null;
  store.discount.isActive = false;
  store.discount.codes = [];
  store.discount.totalDiscountAmount = 0;
  store.discount.nthOrder = config.nthOrder;
  store.discount.discountPercent = config.discountPercent;
}

module.exports = { store, resetStore };
