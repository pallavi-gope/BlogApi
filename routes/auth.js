const express = require('express');
const router = express.Router();
const {AuthController} = require('../controllers'); 
const { signupValidator, signinValidator, emailValidator, userValidator, resetPasswordValidator, changePasswordValidator, updateProfileValidator } = require('../validators/auth_validator');
const validate = require('../validators/validate');
const isAuth = require('../middlewares/isAuth');

router.post('/signup', signupValidator, validate, AuthController.signup);
router.post('/signin', signinValidator, validate, AuthController.signin);
router.post('/send-verification-email', emailValidator, validate, AuthController.verifyCode);
router.post('/verify-user', userValidator, validate, AuthController.verifyUser);
router.post('/forget-password', emailValidator, validate, AuthController.forgetPassword);;
router.post('/reset-password', resetPasswordValidator, validate, AuthController.resetPassword);
router.put('/change-password', isAuth, changePasswordValidator, validate, AuthController.changePassword);
router.put('/update-profile', isAuth, updateProfileValidator, validate,  AuthController.updateProfile);
router.get('/current-user', isAuth,  AuthController.currentUser);

module.exports = router;