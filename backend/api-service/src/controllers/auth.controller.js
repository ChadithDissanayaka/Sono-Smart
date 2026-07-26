const asyncHandler = require('express-async-handler');

const User = require('../models/user.model');
const { generateToken } = require('../utils/jwt.util');
const logger = require('../utils/log4jsutil');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
    logger.trace('[authController] :: register() : Start');
    try {
        const { firstName, lastName, email, password, role, proficiency } = req.body;

        // Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: 'User with this email already exists'
            });
        }

        // Create new user
        const user = await User.create({
            firstName,
            lastName,
            email,
            password,
            role,
            proficiency
        });

        // Generate JWT token
        const token = generateToken(user._id);

        // Return user data and token
        res.status(201).json({
            success: true,
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        logger.error('[authController] :: register() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error during registration',
            error: error.message
        });
    }
    logger.trace('[authController] :: register() : End');
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
    logger.trace('[authController] :: login() : Start');
    try {
        const { email, password } = req.body;

        // Check if email and password are provided
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password'
            });
        }

        // Find user by email and include password for comparison
        const user = await User.findOne({ email }).select('+password');

        // Check if user exists
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Check if password matches
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Generate JWT token
        const token = generateToken(user._id);

        // Return user data and token
        res.status(200).json({
            success: true,
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        logger.error('[authController] :: login() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error during login',
            error: error.message
        });
    }
    logger.trace('[authController] :: login() : End');
});

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
    logger.trace('[authController] :: getMe() : Start');
    try {
        const user = await User.findById(req.user.id);

        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        logger.error('[authController] :: getMe() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching user data',
            error: error.message
        });
    }
    logger.trace('[authController] :: getMe() : End');
});

module.exports = {
    register,
    login,
    getMe
};
