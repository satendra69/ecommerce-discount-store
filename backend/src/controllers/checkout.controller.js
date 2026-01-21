const cartService = require('../services/cart.service');
const discountService = require('../services/discount.service');
const { createOrder } = require('../services/order.service');
const { store } = require('../store/inMemoryStore');
const { validateCheckout } = require('../validators/checkout.validator');

function checkout(req, res, next) {
  try {
    const { userId, discountCode } = validateCheckout(req.body);

    const items = cartService.assertCartNotEmpty(userId);
    const { totalAmount } = cartService.computeCartTotals(items);

    const discountValidation = discountService.validateDiscountCode(discountCode);
    const percent = discountValidation.percent;

    const discountAmount = percent > 0 ? Number(((totalAmount * percent) / 100).toFixed(2)) : 0;
    const finalAmount = Number((totalAmount - discountAmount).toFixed(2));

    const order = createOrder({
      userId,
      items,
      totalAmount,
      discountAmount,
      finalAmount,
      discountCodeUsed: discountValidation.code,
    });

    // If discount used -> mark used and track discount amount
    if (discountValidation.code) {
      discountService.markDiscountUsed(discountValidation.code);
      store.discount.totalDiscountAmount = Number(
        (store.discount.totalDiscountAmount + discountAmount).toFixed(2),
      );
    }

    cartService.clearCart(userId);

    res.status(201).json({
      status: 'success',
      order,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { checkout };
