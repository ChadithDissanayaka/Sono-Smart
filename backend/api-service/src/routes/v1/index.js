const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const patientRoutes = require('./patient.routes');
const quizRoutes = require('./quiz.routes');
const scanRoutes = require('./scan.routes');
const reportRoutes = require('./report.routes');

router.use('/auth', authRoutes);
router.use('/patients', patientRoutes);
router.use('/quiz', quizRoutes);
router.use('/scan', scanRoutes);
router.use('/reports', reportRoutes);

module.exports = router;
