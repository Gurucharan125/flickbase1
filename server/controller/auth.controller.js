
const { authService, emailService } = require('../services/')

const httpStatus = require('http-status').status
const authContrller = {
    async register(req, res, next) {
        try {

            //body
            const { email, password } = req.body;
            //create user
            const user = await authService.createUserService(email, password);
            //generate token
            const token = await authService.generateToken(user);
            //send response
            await emailService.generateMail(email, user);

            res.cookie('x-access-token', token, { httpOnly: true, path: '/' })
                .status(httpStatus.CREATED).send({
                    success: true,
                    message: 'User created successfully',
                    user,
                    token
                })
        } catch (err) {
            next(err);
        }
    },


    async login(req, res, next) {
        try {
            //body
            const { email, password } = req.body;
            //create user
            const user = await authService.loginService(email, password);
            //generate token
            const token = await authService.generateToken(user);
            //send response

            res.cookie('x-access-token', token, { httpOnly: true, path: '/' })
                .send({
                    user,
                    token
                })

        } catch (err) {
            next(err);
        }
    },

    async isAuth(req, res, next) {
        try {
            res.status(httpStatus.OK).send(req.user)
        } catch (err) {
            next(err);
        }
    },

    async testRole(req, res, next) {
        try {
            res.status(httpStatus.OK).send(req.user)
        } catch (err) {
            next(err);
        }
    },

    async logout(req, res, next) {
        try {
            res.clearCookie('x-access-token', { path: '/' }).status(httpStatus.OK).send({ message: 'Logged out' });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = authContrller;
