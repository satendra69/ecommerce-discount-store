const { ApiError } = require('../errors/ApiError');

function validateAddToCart(body) {
  const { userId, item } = body || {};

  if (!userId || typeof userId !== 'string') {
    throw new ApiError('userId is required and must be a string', 400);
  }

  if (!item || typeof item !== 'object') {
    throw new ApiError('item is required', 400);
  }

  const { itemId, name, price, qty } = item;

  if (!itemId || typeof itemId !== 'string') {
    throw new ApiError('item.itemId is required and must be a string', 400);
  }
  if (!name || typeof name !== 'string') {
    throw new ApiError('item.name is required and must be a string', 400);
  }
  if (typeof price !== 'number' || Number.isNaN(price) || price <= 0) {
    throw new ApiError('item.price must be a positive number', 400);
  }
  if (!Number.isInteger(qty) || qty <= 0) {
    throw new ApiError('item.qty must be a positive integer', 400);
  }

  return { userId, item: { itemId, name, price, qty } };
}

module.exports = { validateAddToCart };
