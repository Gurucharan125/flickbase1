const User = require('../models/users');

const httpStatus = require('http-status').status;
const { ApiError } = require('../middleware/apiError');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const findUserByEmail = async (email) => {
    try {
        const user = await User.findOne({ email });
        return user;
    } catch (err) {
        console.log(err);
        throw err;
    }
}

const findUserById = async (id) => {
    try {
        const user = await User.findById(id);
        return user;
    } catch (err) {
        console.log(err);
        throw err;
    }
}

const userObj = (user) => {
    return {
        ...user._doc,
        id: user._id.toHexString()
    }
}

const updateUserProfile = async (req) => {
    try {
        const user = await User.findOneAndUpdate(
            { _id: req.user.id },
            {
                "$set": {
                    firstname: req.body.firstname,
                    lastname: req.body.lastname,

                }
            },
            { new: true, runValidators: true }
        );
        if (!user) {
            throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
        }
        return user;
    } catch (err) {
        console.log(err);
        throw err;
    }
}

const validateToken = async (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'Invalid token');
    }
}

const updateVerify = async (id) => {
    try {
        const user = await User.findOneAndUpdate(
            { _id: id },
            {
                "$set": {
                    verified: true
                }
            },
            { new: true, runValidators: true }
        );
        if (!user) {
            throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
        }
        return user;
    } catch (err) {
        console.log(err);
        throw err;
    }
}
module.exports = {
    findUserByEmail, findUserById, userObj,
    updateUserProfile, validateToken, updateVerify
};