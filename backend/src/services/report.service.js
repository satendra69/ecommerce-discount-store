const { store } = require('../store/inMemoryStore');

function buildAdminReport() {
  const orders = store.orders;

  let totalItemsPurchased = 0;
  let totalPurchaseAmount = 0;
  let totalDiscountAmount = store.discount.totalDiscountAmount;

  for (const o of orders) {
    totalPurchaseAmount += o.totalAmount;
    totalItemsPurchased += o.items.reduce((sum, it) => sum + it.qty, 0);
  }

  return {
    totalOrders: orders.length,
    totalItemsPurchased,
    totalPurchaseAmount,
    discountCodes: store.discount.codes.map((c) => ({
      code: c.code,
      createdAt: c.createdAt,
      used: c.used,
      usedAt: c.usedAt,
    })),
    totalDiscountAmount,
  };
}

module.exports = { buildAdminReport };
