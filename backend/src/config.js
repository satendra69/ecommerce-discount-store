const config = {
  port: process.env.PORT ? Number(process.env.PORT) : 3000,
  nthOrder: process.env.NTH_ORDER ? Number(process.env.NTH_ORDER) : 3, // every nth order
  discountPercent: process.env.DISCOUNT_PERCENT ? Number(process.env.DISCOUNT_PERCENT) : 10,
};

module.exports = { config };
