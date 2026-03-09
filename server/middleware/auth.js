const passport = require('passport');
const { ApiError } = require('./apiError');
const httpStatus = require('http-status').status;
const { roles, grantObject } = require('../config/roles');

const verify = (req, res, resolve, reject, rights) => async (err, user, info) => {
    if (err || !user) {
        return reject(new ApiError(httpStatus.UNAUTHORIZED, 'Please authenticate'));
    }
    req.user = {
        id: user._id,
        email: user.email,
        role: user.role
    };


    if (rights.length) {
        const action = rights[0]
        const resource = rights[1]
        const permission = roles.can(req.user.role)[action](resource);
        if (!permission.granted) {
            return reject(new ApiError(httpStatus.FORBIDDEN, 'You do not have permission to perform this action'));
        }
        res.locals.permission = permission;
    }
    resolve();
};

const auth = (...rights) => async (req, res, next) => {
    return new Promise((resolve, reject) => {
        passport.authenticate('jwt', { session: false }, verify(req, res, resolve, reject,
            rights))(req, res, next);
    })
        .then(() => next())
        .catch((err) => next(err));
}

module.exports = auth;
