const { store } = require('../store/inMemoryStore');
const { ApiError } = require('../errors/ApiError');

function getCart(userId) {
  return store.carts.get(userId) || [];
}

function addToCart(userId, item) {
  const cart = getCart(userId);

  // merge by itemId
  const existing = cart.find((x) => x.itemId === item.itemId);
  if (existing) {
    existing.qty += item.qty;
  } else {
    cart.push({ ...item });
  }

  store.carts.set(userId, cart);
  return cart;
}

function clearCart(userId) {
  store.carts.set(userId, []);
}

function assertCartNotEmpty(userId) {
  const cart = getCart(userId);
  if (!cart.length) {
    throw new ApiError('Cart is empty', 400);
  }
  return cart;
}

function computeCartTotals(items) {
  const totalAmount = items.reduce((sum, it) => sum + it.price * it.qty, 0);
  const totalItems = items.reduce((sum, it) => sum + it.qty, 0);
  return { totalAmount, totalItems };
}

module.exports = {
  getCart,
  addToCart,
  clearCart,
  assertCartNotEmpty,
  computeCartTotals,
};
