const asyncHandler = require('express-async-handler');

const ScanResult = require('../models/scanResult.model');
const logger = require('../utils/log4jsutil');

// Base URL for the FastAPI organ detection service
const ORGAN_DETECTION_API = process.env.ORGAN_DETECTION_API || 'http://localhost:8000';

// @desc    Save scan result
// @route   POST /api/scan/results
// @access  Private
const saveScanResult = asyncHandler(async (req, res) => {
    logger.trace('[scanController] :: saveScanResult() : Start');
    try {
        const { scanSections, totalScans, correctScans, startTime, endTime } = req.body;

        const accuracy = (correctScans / totalScans) * 100;

        const startTimeDate = new Date(startTime);
        const endTimeDate = new Date(endTime);
        const sessionDuration = Math.round((endTimeDate - startTimeDate) / 1000);

        const scanResult = await ScanResult.create({
            user: req.user.id,
            scanSections,
            totalScans,
            correctScans,
            accuracy,
            startTime: startTimeDate,
            endTime: endTimeDate,
            sessionDuration
        });

        res.status(201).json({
            success: true,
            data: scanResult
        });
    } catch (error) {
        logger.error('[scanController] :: saveScanResult() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while saving scan result',
            error: error.message
        });
    }
    logger.trace('[scanController] :: saveScanResult() : End');
});

// @desc    Get all scan results for a user
// @route   GET /api/scan/results
// @access  Private
const getScanResults = asyncHandler(async (req, res) => {
    logger.trace('[scanController] :: getScanResults() : Start');
    try {
        const scanResults = await ScanResult.find({ user: req.user.id }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: scanResults.length,
            data: scanResults
        });
    } catch (error) {
        logger.error('[scanController] :: getScanResults() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching scan results',
            error: error.message
        });
    }
    logger.trace('[scanController] :: getScanResults() : End');
});

// @desc    Get single scan result
// @route   GET /api/scan/results/:id
// @access  Private
const getScanResult = asyncHandler(async (req, res) => {
    logger.trace('[scanController] :: getScanResult() : Start');
    try {
        const scanResult = await ScanResult.findById(req.params.id);

        if (!scanResult) {
            return res.status(404).json({
                success: false,
                message: 'Scan result not found'
            });
        }

        if (scanResult.user.toString() !== req.user.id && req.user.role !== 'professional') {
            return res.status(401).json({
                success: false,
                message: 'Not authorized to access this scan result'
            });
        }

        res.status(200).json({
            success: true,
            data: scanResult
        });
    } catch (error) {
        logger.error('[scanController] :: getScanResult() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching scan result',
            error: error.message
        });
    }
    logger.trace('[scanController] :: getScanResult() : End');
});

// @desc    Detect organs in ultrasound image
// @route   POST /api/scan/detect-organs
// @access  Private
const detectOrgans = asyncHandler(async (req, res) => {
    logger.trace('[scanController] :: detectOrgans() : Start');
    try {
        const { imageData } = req.body;

        if (!imageData) {
            return res.status(400).json({
                success: false,
                message: 'Image data is required'
            });
        }

        // Call the FastAPI organ detection service
        const response = await fetch(`${ORGAN_DETECTION_API}/detect-organs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ imageData })
        });

        if (!response.ok) {
            const errorBody = await response.json().catch(() => ({}));
            logger.error('[scanController] :: detectOrgans() : FastAPI error: ' + JSON.stringify(errorBody));
            return res.status(502).json({
                success: false,
                message: 'Organ detection service returned an error',
                error: errorBody.detail || 'Unknown error'
            });
        }

        const detectionResult = await response.json();

        res.status(200).json({
            success: true,
            data: detectionResult
        });

    } catch (error) {
        logger.error('[scanController] :: detectOrgans() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while detecting organs',
            error: error.message
        });
    }
    logger.trace('[scanController] :: detectOrgans() : End');
});

module.exports = {
    saveScanResult,
    getScanResults,
    getScanResult,
    detectOrgans
};
