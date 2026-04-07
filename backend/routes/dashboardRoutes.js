const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/feeController');

router.get('/', getDashboardStats);

module.exports = router;
