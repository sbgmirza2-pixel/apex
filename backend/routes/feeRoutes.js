const express = require('express');
const router = express.Router();
const { generateMonthlyFees, getFees, toggleFeeStatus } = require('../controllers/feeController');

router.post('/generate', generateMonthlyFees);
router.get('/', getFees);
router.patch('/:id/status', toggleFeeStatus);

module.exports = router;
