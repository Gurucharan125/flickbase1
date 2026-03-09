const express = require('express');
const userController = require('../controller/users.controller');
const router = express.Router();

const auth = require('../middleware/auth');

router.route('/profile')
    .get(auth('readOwn', 'profile'), userController.profile)
    .patch(auth('updateOwn', 'profile'), userController.updateProfile)

router.patch('/email', auth('updateOwn', 'profile'), userController.updateEmail)
router.get('/verify', userController.verifyEmail)
module.exports = router;