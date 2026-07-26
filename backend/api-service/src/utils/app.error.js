/**
 * AppError carries an HTTP status code alongside a human-readable message.
 * Throw this from anywhere in a controller/middleware and the global
 * errorHandler middleware will turn it into a clean JSON response with
 * the right status code, instead of a generic 500.
 *
 * Usage:
 *   throw new AppError(404, 'Patient not found');
 */
class AppError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
    }
}

module.exports = AppError;
