const { store } = require('../store/inMemoryStore');
const { v4: uuidv4 } = require('uuid');

function createOrder({ userId, items, totalAmount, discountAmount, finalAmount, discountCodeUsed }) {
  const order = {
    orderId: `ORD-${uuidv4()}`,
    userId,
    items,
    totalAmount,
    discountApplied: discountAmount > 0,
    discountAmount,
    finalAmount,
    discountCodeUsed: discountCodeUsed || null,
    createdAt: new Date().toISOString(),
  };

  store.orders.push(order);
  return order;
}

module.exports = { createOrder };
