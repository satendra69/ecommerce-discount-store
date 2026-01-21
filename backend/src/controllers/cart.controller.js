const cartService = require('../services/cart.service');
const { validateAddToCart } = require('../validators/cart.validator');

function addToCart(req, res, next) {
  try {
    const { userId, item } = validateAddToCart(req.body);
    const cart = cartService.addToCart(userId, item);
    res.status(200).json({ status: 'success', cart });
  } catch (err) {
    next(err);
  }
}

function getCart(req, res, next) {
  try {
    const { userId } = req.params;
    const cart = cartService.getCart(userId);
    const totals = cartService.computeCartTotals(cart);
    res.status(200).json({ userId, cart, totals });
  } catch (err) {
    next(err);
  }
}

module.exports = { addToCart, getCart };
