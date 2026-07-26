const logger = require('../utils/log4jsutil');

/**
 * Last-resort error handler. Registered after every route, so anything that
 * escapes a controller's own try/catch (or is thrown via AppError) lands
 * here exactly once.
 */
const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    if (statusCode >= 500) {
        logger.error(`[errorMiddleware] :: ${req.method} ${req.originalUrl} : ${err.message}`);
    }

    res.status(statusCode).json({
        success: false,
        message: err.message || 'Something went wrong!',
        error: process.env.NODE_ENV === 'production' ? undefined : err.stack
    });
};

module.exports = { errorHandler };
