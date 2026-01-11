const express = require('express');
const router = express.Router();
const { signup, login, getMe } = require('../controllers/authController')
const { protect } = require('../middleware/auth');

// public routes
router.post('/signup', signup);
router.post('/login', login);

// protected route (requires authentication)
router.get('/me', protect, getMe);

module.exports = router;