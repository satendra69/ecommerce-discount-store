function randomPart(len = 6) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function generateDiscountCode(prefix = 'SAVE10') {
  return `${prefix}-${randomPart(6)}`;
}

module.exports = { generateDiscountCode };
