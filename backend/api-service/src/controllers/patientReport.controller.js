const asyncHandler = require('express-async-handler');

const PatientReport = require('../models/patientReport.model');
const Patient = require('../models/patient.model');
const logger = require('../utils/log4jsutil');

// Generate a friendly ID for patient reports in the format REP-YYYY-XXXX
const generateFriendlyId = async (patient) => {
    const currentYear = new Date().getFullYear();
    const prefix = `REP-${currentYear}-`;

    // Find the highest numbered report for this year
    const highestReport = await PatientReport.findOne({
        friendlyId: { $regex: `^${prefix}` }
    })
        .sort({ friendlyId: -1 });

    let nextNumber = 1;

    if (highestReport && highestReport.friendlyId) {
        // Extract the number part from the existing ID
        const currentNumber = parseInt(highestReport.friendlyId.slice(prefix.length), 10);
        nextNumber = currentNumber + 1;
    }

    const patientName = await Patient.findById(patient);
    if (!patientName) {
        throw new Error('Patient not found');
    }
    const patientFirstName = patientName.firstName;
    const patientLastName = patientName.lastName;
    const patientNameInitials = patientFirstName + patientLastName.charAt(0);

    // Format the number with leading zeros (4 digits)
    return `${prefix}${nextNumber.toString().padStart(4, '0')}-${patientNameInitials}`;
};

// @desc    Save patient report
// @route   POST /api/reports
// @access  Private
const savePatientReport = asyncHandler(async (req, res) => {
    logger.trace('[patientReportController] :: savePatientReport() : Start');
    try {
        const { patient, scanImages, diagnosticName, instructions, conditionDetails, additionalNotes } = req.body;

        // Generate a friendly ID for the report
        const friendlyId = await generateFriendlyId(patient);

        // Create patient report
        const patientReport = await PatientReport.create({
            friendlyId,
            user: req.user.id,
            patient,
            scanImages,
            diagnosticName,
            instructions,
            conditionDetails,
            additionalNotes
        });

        res.status(201).json({
            success: true,
            data: patientReport
        });
    } catch (error) {
        logger.error('[patientReportController] :: savePatientReport() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while saving patient report',
            error: error.message
        });
    }
    logger.trace('[patientReportController] :: savePatientReport() : End');
});

// @desc    Get all patient reports for a user
// @route   GET /api/reports
// @access  Private
const getPatientReports = asyncHandler(async (req, res) => {
    logger.trace('[patientReportController] :: getPatientReports() : Start');
    try {
        const patientReports = await PatientReport.find({ user: req.user.id })
            .populate('patient', 'firstName lastName dateOfBirth gender email phone address createdAt')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: patientReports.length,
            data: patientReports
        });
    } catch (error) {
        logger.error('[patientReportController] :: getPatientReports() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching patient reports',
            error: error.message
        });
    }
    logger.trace('[patientReportController] :: getPatientReports() : End');
});

// @desc    Get single patient report
// @route   GET /api/reports/:id
// @access  Private
const getPatientReport = asyncHandler(async (req, res) => {
    logger.trace('[patientReportController] :: getPatientReport() : Start');
    try {
        const patientReport = await PatientReport.findById(req.params.id)
            .populate('patient', 'firstName lastName dateOfBirth gender email phone address createdAt');

        if (!patientReport) {
            return res.status(404).json({
                success: false,
                message: 'Patient report not found'
            });
        }

        // Make sure user owns the patient report
        if (patientReport.user.toString() !== req.user.id && req.user.role !== 'professional') {
            return res.status(401).json({
                success: false,
                message: 'Not authorized to access this patient report'
            });
        }

        res.status(200).json({
            success: true,
            data: patientReport
        });
    } catch (error) {
        logger.error('[patientReportController] :: getPatientReport() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching patient report',
            error: error.message
        });
    }
    logger.trace('[patientReportController] :: getPatientReport() : End');
});

// @desc    Update patient report
// @route   PUT /api/reports/:id
// @access  Private
const updatePatientReport = asyncHandler(async (req, res) => {
    logger.trace('[patientReportController] :: updatePatientReport() : Start');
    try {
        let patientReport = await PatientReport.findById(req.params.id);

        if (!patientReport) {
            return res.status(404).json({
                success: false,
                message: 'Patient report not found'
            });
        }

        // Make sure user owns the patient report
        if (patientReport.user.toString() !== req.user.id && req.user.role !== 'professional') {
            return res.status(401).json({
                success: false,
                message: 'Not authorized to update this patient report'
            });
        }

        // Update patient report
        patientReport = await PatientReport.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate('patient', 'firstName lastName dateOfBirth gender email phone address createdAt');

        res.status(200).json({
            success: true,
            data: patientReport
        });
    } catch (error) {
        logger.error('[patientReportController] :: updatePatientReport() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while updating patient report',
            error: error.message
        });
    }
    logger.trace('[patientReportController] :: updatePatientReport() : End');
});

// @desc    Delete patient report
// @route   DELETE /api/reports/:id
// @access  Private
const deletePatientReport = asyncHandler(async (req, res) => {
    logger.trace('[patientReportController] :: deletePatientReport() : Start');
    try {
        const patientReport = await PatientReport.findById(req.params.id);

        if (!patientReport) {
            return res.status(404).json({
                success: false,
                message: 'Patient report not found'
            });
        }

        // Make sure user owns the patient report
        if (patientReport.user.toString() !== req.user.id && req.user.role !== 'professional') {
            return res.status(401).json({
                success: false,
                message: 'Not authorized to delete this patient report'
            });
        }

        await patientReport.deleteOne();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        logger.error('[patientReportController] :: deletePatientReport() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting patient report',
            error: error.message
        });
    }
    logger.trace('[patientReportController] :: deletePatientReport() : End');
});

module.exports = {
    savePatientReport,
    getPatientReports,
    getPatientReport,
    updatePatientReport,
    deletePatientReport
};
