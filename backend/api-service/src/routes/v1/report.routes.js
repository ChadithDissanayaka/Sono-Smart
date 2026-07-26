const express = require('express');
const router = express.Router();
const {
    savePatientReport,
    getPatientReports,
    getPatientReport,
    updatePatientReport,
    deletePatientReport
} = require('../../controllers/patientReport.controller');
const { generateWithClaude, generateWithGPT } = require('../../controllers/reportAI.controller');
const { protect } = require('../../middleware/auth.middleware');

router.post('/', protect, savePatientReport);
router.get('/', protect, getPatientReports);
router.get('/:id', protect, getPatientReport);
router.put('/:id', protect, updatePatientReport);
router.delete('/:id', protect, deletePatientReport);
router.post('/ai/claude', protect, generateWithClaude);
router.post('/ai/gpt', protect, generateWithGPT);

module.exports = router;
