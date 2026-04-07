const express = require('express');
const router = express.Router();
const { authAdmin, registerAdmin } = require('../controllers/authController');

router.post('/login', authAdmin);
router.post('/register', registerAdmin); // Included for initial setup

module.exports = router;
