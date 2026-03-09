const User = require('../models/users');
const jwt = require('jsonwebtoken');
const { findUserByEmail } = require('./users.service');
const { ApiError } = require('../middleware/apiError');
const httpStatus = require('http-status').status;

const createUserService = async (email, password) => {
    try {
        if (await findUserByEmail(email)) {
            throw new ApiError(httpStatus.BAD_REQUEST, 'Email already taken');
        }
        const user = await User.create({ email, password });
        return user;
    } catch (err) {
        throw err;
    }
}

const generateToken = async (user) => {
    try {
        const token = await user.generateToken();
        return token;
    } catch (err) {
        throw err;
    }
}

const loginService = async (email, password) => {
    try {
        const user = await findUserByEmail(email);
        if (!user) {
            throw new Error('User not found');
        }
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            throw new Error('Invalid password');
        }
        return user;
    } catch (err) {
        throw err;
    }
}
module.exports = { createUserService, generateToken, loginService };