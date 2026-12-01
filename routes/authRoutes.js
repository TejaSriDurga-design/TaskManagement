const express = require('express');
const authLimiter = require('../middleware/authLimiter');
const router = express.Router();

const { registerUser, loginUser } = require('../controllers/authController');

// Register user
router.post('/register', registerUser);

// Login user
router.post('/login', authLimiter, loginUser);

module.exports = router;