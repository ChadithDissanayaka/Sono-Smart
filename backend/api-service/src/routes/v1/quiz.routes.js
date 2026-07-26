const express = require('express');
const router = express.Router();
const { saveQuizResult, getQuizResults, getQuizResult } = require('../../controllers/quiz.controller');
const { protect } = require('../../middleware/auth.middleware');

// All routes are protected
router.post('/results', protect, saveQuizResult);
router.get('/results', protect, getQuizResults);
router.get('/results/:id', protect, getQuizResult);

module.exports = router;
