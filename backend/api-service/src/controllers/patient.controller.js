const asyncHandler = require('express-async-handler');

const Patient = require('../models/patient.model');
const logger = require('../utils/log4jsutil');

// @desc    Get all patients
// @route   GET /api/patients
// @access  Private
const getPatients = asyncHandler(async (req, res) => {
    logger.trace('[patientController] :: getPatients() : Start');
    try {
        const patients = await Patient.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: patients.length,
            data: patients
        });
    } catch (error) {
        logger.error('[patientController] :: getPatients() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching patients',
            error: error.message
        });
    }
    logger.trace('[patientController] :: getPatients() : End');
});

// @desc    Get single patient
// @route   GET /api/patients/:id
// @access  Private
const getPatient = asyncHandler(async (req, res) => {
    logger.trace('[patientController] :: getPatient() : Start');
    try {
        const patient = await Patient.findById(req.params.id);

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: 'Patient not found'
            });
        }

        res.status(200).json({
            success: true,
            data: patient
        });
    } catch (error) {
        logger.error('[patientController] :: getPatient() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching patient',
            error: error.message
        });
    }
    logger.trace('[patientController] :: getPatient() : End');
});

// @desc    Create new patient
// @route   POST /api/patients
// @access  Private
const createPatient = asyncHandler(async (req, res) => {
    logger.trace('[patientController] :: createPatient() : Start');
    try {
        const patient = await Patient.create(req.body);

        res.status(201).json({
            success: true,
            data: patient
        });
    } catch (error) {
        logger.error('[patientController] :: createPatient() : ' + error.message);

        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', ')
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error while creating patient',
            error: error.message
        });
    }
    logger.trace('[patientController] :: createPatient() : End');
});

// @desc    Update patient
// @route   PUT /api/patients/:id
// @access  Private
const updatePatient = asyncHandler(async (req, res) => {
    logger.trace('[patientController] :: updatePatient() : Start');
    try {
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: 'Patient not found'
            });
        }

        res.status(200).json({
            success: true,
            data: patient
        });
    } catch (error) {
        logger.error('[patientController] :: updatePatient() : ' + error.message);

        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', ')
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error while updating patient',
            error: error.message
        });
    }
    logger.trace('[patientController] :: updatePatient() : End');
});

// @desc    Delete patient
// @route   DELETE /api/patients/:id
// @access  Private
const deletePatient = asyncHandler(async (req, res) => {
    logger.trace('[patientController] :: deletePatient() : Start');
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: 'Patient not found'
            });
        }

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        logger.error('[patientController] :: deletePatient() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting patient',
            error: error.message
        });
    }
    logger.trace('[patientController] :: deletePatient() : End');
});

module.exports = {
    getPatients,
    getPatient,
    createPatient,
    updatePatient,
    deletePatient
};
