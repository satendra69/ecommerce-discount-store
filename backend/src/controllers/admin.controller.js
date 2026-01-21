const { generateCodeIfEligible } = require('../services/discount.service');
const { buildAdminReport } = require('../services/report.service');

function generateDiscount(req, res, next) {
  try {
    const result = generateCodeIfEligible();
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

function report(req, res, next) {
  try {
    const data = buildAdminReport();
    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
}

module.exports = { generateDiscount, report };
