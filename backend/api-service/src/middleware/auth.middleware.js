const asyncHandler = require('express-async-handler');

const { verifyToken } = require('../utils/jwt.util');
const User = require('../models/user.model');
const AppError = require('../utils/app.error');
const logger = require('../utils/log4jsutil');

/**
 * Verifies the JWT sent as `Authorization: Bearer <token>` (or a `token`
 * cookie, kept for backward compatibility), loads the user, and attaches
 * it to req.user. Same contract as the original protect() middleware.
 */
const protect = asyncHandler(async (req, res, next) => {
    logger.trace('[authMiddleware] :: protect() : Start');
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
    }

    if (!token) {
        throw new AppError(401, 'Not authorized to access this route');
    }

    const { valid, expired, decoded } = verifyToken(token);

    if (!valid) {
        throw new AppError(
            401,
            expired ? 'Your session has expired. Please log in again.' : 'Invalid authentication token'
        );
    }

    const user = await User.findById(decoded.id);

    if (!user) {
        throw new AppError(401, 'User not found');
    }

    req.user = user;
    logger.trace('[authMiddleware] :: protect() : End');
    next();
});

/**
 * Restricts a route to the given role(s). Not currently wired into any
 * route (kept for parity with the original file, where it was also
 * unused-but-available).
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            throw new AppError(403, `User role ${req.user.role} is not authorized to access this route`);
        }
        next();
    };
};

module.exports = {
    protect,
    authorize
};
