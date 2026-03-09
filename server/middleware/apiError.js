const mongoose = require('mongoose');

const httpStatus = require('http-status').status;

class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        this.message = message;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}

const handleError = (err, res, next) => {
    let { statusCode, message } = err;

    if (!statusCode) {
        statusCode = httpStatus.INTERNAL_SERVER_ERROR;
        message = 'Something went wrong!';
    }

    res.status(statusCode).json({
        status: 'error',
        statusCode,
        message,
        stack: err.stack
    })
}

const convertToApiError = (err, req, res, next) => {
    let error = err;
    if (!(error instanceof ApiError)) {
        const statusCode = error.statusCode || (error instanceof mongoose.Error ?
            httpStatus.BAD_REQUEST : httpStatus.INTERNAL_SERVER_ERROR);
        const message = error.message || httpStatus[statusCode];
        error = new ApiError(statusCode, message);
    }
    next(error);
}

module.exports = { ApiError, handleError, convertToApiError };