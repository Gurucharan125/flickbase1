const { usersService, authService, emailService } = require('../services');
const User = require('../models/users');
const httpStatus = require('http-status').status;
const { ApiError } = require('../middleware/apiError');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const userController = {
    async profile(req, res, next) {
        try {
            const user = await User.findById(req.user.id);
            res.json(res.locals.permission.filter(
                usersService.userObj(user)
            ))
        } catch (err) {
            next(err);
        }
    },
    //update profile
    async updateProfile(req, res, next) {
        try {
            const user = await usersService.updateUserProfile(req);
            if (!user) {
                throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
            }
            res.json(res.locals.permission.filter(
                usersService.userObj(user)
            ))
        } catch (err) {
            next(err);
        }
    },
    //update email
    async updateEmail(req, res, next) {
        try {
            const user = await usersService.updateEmailService(req);
            const token = await authService.generateToken(user);

            await emailService.generateMail(user.email, user);
            res.json(res.locals.permission.filter(
                usersService.userObj(user)
            ))
        } catch (err) {
            next(err);
        }
    },
    async verifyEmail(req, res, next) {
        try {
            const token = await usersService.validateToken(req.query.validation)
            const user = await usersService.updateVerify(token.sub);
            res.status(httpStatus.OK).send({
                success: true,
                verified: true,
                message: 'Email verified successfully',
                user
            })
        } catch (err) {
            next(err);
        }
    }
}


module.exports = userController;      