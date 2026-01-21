const { ApiError } = require('../errors/ApiError');

function validateCheckout(body) {
  const { userId, discountCode } = body || {};

  if (!userId || typeof userId !== 'string') {
    throw new ApiError('userId is required and must be a string', 400);
  }

  if (discountCode !== undefined && discountCode !== null && typeof discountCode !== 'string') {
    throw new ApiError('discountCode must be a string', 400);
  }

  return { userId, discountCode: discountCode || null };
}

module.exports = { validateCheckout };
