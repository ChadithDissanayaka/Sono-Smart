const asyncHandler = require('express-async-handler');

const User = require('../models/user.model');
const { generateToken, generateRefreshToken, verifyRefreshToken } = require('../utils/jwt.util');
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

        // Generate JWT tokens
        const token = generateToken(user._id);
        const refreshToken = generateRefreshToken(user._id);

        user.refreshToken = refreshToken;
        await user.save();

        // Return user data and tokens
        res.status(201).json({
            success: true,
            token,
            refreshToken,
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

        // Generate JWT tokens
        const token = generateToken(user._id);
        const refreshToken = generateRefreshToken(user._id);

        user.refreshToken = refreshToken;
        await user.save();

        // Return user data and tokens
        res.status(200).json({
            success: true,
            token,
            refreshToken,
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

// @desc    Refresh access token
// @route   POST /api/auth/refresh-token
// @access  Public
const refreshToken = asyncHandler(async (req, res) => {
    logger.trace('[authController] :: refreshToken() : Start');
    try {
        const { refreshToken: tokenFromReq } = req.body;

        if (!tokenFromReq) {
            return res.status(400).json({
                success: false,
                message: 'Refresh token is required'
            });
        }

        const { valid, expired, decoded } = verifyRefreshToken(tokenFromReq);

        if (!valid) {
            return res.status(401).json({
                success: false,
                message: expired ? 'Refresh token has expired' : 'Invalid refresh token'
            });
        }

        const user = await User.findById(decoded.id).select('+refreshToken');

        if (!user || user.refreshToken !== tokenFromReq) {
            return res.status(401).json({
                success: false,
                message: 'Invalid refresh token'
            });
        }

        // Token rotation: generate new access token and new refresh token
        const newAccessToken = generateToken(user._id);
        const newRefreshToken = generateRefreshToken(user._id);

        user.refreshToken = newRefreshToken;
        await user.save();

        res.status(200).json({
            success: true,
            token: newAccessToken,
            refreshToken: newRefreshToken,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        logger.error('[authController] :: refreshToken() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error during token refresh',
            error: error.message
        });
    }
    logger.trace('[authController] :: refreshToken() : End');
});

// @desc    Logout user / revoke refresh token
// @route   POST /api/auth/logout
// @access  Private
const logout = asyncHandler(async (req, res) => {
    logger.trace('[authController] :: logout() : Start');
    try {
        if (req.user && req.user._id) {
            await User.findByIdAndUpdate(req.user._id, { refreshToken: null });
        }

        res.status(200).json({
            success: true,
            message: 'Logged out successfully'
        });
    } catch (error) {
        logger.error('[authController] :: logout() : ' + error.message);
        res.status(500).json({
            success: false,
            message: 'Server error during logout',
            error: error.message
        });
    }
    logger.trace('[authController] :: logout() : End');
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
    refreshToken,
    logout,
    getMe
};
