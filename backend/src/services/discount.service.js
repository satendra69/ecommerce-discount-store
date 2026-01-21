const { store } = require('../store/inMemoryStore');
const { generateDiscountCode } = require('../utils/discountCode');
const { ApiError } = require('../errors/ApiError');

/**
 * Validates a discount code and returns discount percentage.
 * Discount can only be used once.
 */
function validateDiscountCode(code) {
  const discountState = store.discount;

  if (!code) return { isValid: true, percent: 0, code: null };

  if (!discountState.isActive || !discountState.activeCode) {
    throw new ApiError('No active discount code available', 400);
  }

  if (code !== discountState.activeCode) {
    throw new ApiError('Invalid discount code', 400);
  }

  return { isValid: true, percent: discountState.discountPercent, code };
}

function markDiscountUsed(code) {
  const discountState = store.discount;
  if (!code) return;

  // mark inactive
  discountState.isActive = false;
  discountState.activeCode = null;

  // mark code used
  const entry = discountState.codes.find((c) => c.code === code);
  if (entry) {
    entry.used = true;
    entry.usedAt = new Date().toISOString();
  }
}

/**
 * Admin endpoint: generate discount code only if:
 * - orderCount % nthOrder === 0
 * - there isn't already an active code available
 */
function generateCodeIfEligible() {
  const discountState = store.discount;
  const orderCount = store.orders.length;

  if (discountState.isActive && discountState.activeCode) {
    return {
      isGenerated: false,
      reason: 'A discount code is already active',
      discountCode: discountState.activeCode,
    };
  }

  if (orderCount === 0 || orderCount % discountState.nthOrder !== 0) {
    return {
      isGenerated: false,
      reason: `Not eligible yet. Current orders: ${orderCount}. Eligible on every ${discountState.nthOrder}th order.`,
      discountCode: null,
    };
  }

  const code = generateDiscountCode('SAVE10');
  discountState.activeCode = code;
  discountState.isActive = true;
  discountState.codes.push({
    code,
    createdAt: new Date().toISOString(),
    usedAt: null,
    used: false,
  });

  return { isGenerated: true, discountCode: code };
}

module.exports = {
  validateDiscountCode,
  markDiscountUsed,
  generateCodeIfEligible,
};
