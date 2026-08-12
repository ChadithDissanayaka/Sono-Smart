const express = require('express');
const router = express.Router();
const { register, login, refreshToken, logout, getMe } = require('../../controllers/auth.controller');
const { protect } = require('../../middleware/auth.middleware');

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/refresh-token', refreshToken);

// Protected routes
router.post('/logout', protect, logout);
router.get('/me', protect, getMe);

module.exports = router;
