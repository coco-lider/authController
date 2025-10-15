const { Router } = require('express');
const authController = require('../controller/auth.controller');
const authRouter = Router();

authRouter.post('/register', authController.REGISTER_USER);
authRouter.post('/login', authController.LOGIN_USER);

module.exports = authRouter;