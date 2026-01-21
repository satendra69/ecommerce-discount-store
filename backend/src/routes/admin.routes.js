const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');

router.post('/discount/generate', adminController.generateDiscount);
router.get('/report', adminController.report);

module.exports = router;
