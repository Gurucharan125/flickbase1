const express = require('express');
const authController = require('../controller/auth.controller');
const router = express.Router();
const auth = require('../middleware/auth');
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/isauth', auth(), authController.isAuth);
router.post('/testrole', auth('createAny', 'test'), authController.testRole);
router.get('/logout', authController.logout);

module.exports = router;  