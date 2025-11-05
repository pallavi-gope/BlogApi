const { check } = require("express-validator");
const validateEmail = require("./validateEmail");

const signupValidator = [
    check("name").notEmpty().withMessage("Name is required"), 
    check("email")
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Invalid email"), 
    check("password")
        .notEmpty().withMessage("Password is required")
        .isLength({min: 6}).withMessage("password should be at least 6 characters long!")
];

const signinValidator = [
    check("email").notEmpty().withMessage("Email is required").isEmail().withMessage("Invalid email"),
    check("password").notEmpty().withMessage("Password is required")
];

const emailValidator = [
    check("email").notEmpty().withMessage("Email is required").isEmail().withMessage("Invalid email"),
];

const userValidator = [
    check("email").notEmpty().withMessage("Email is required").isEmail().withMessage("Invalid email"),
    check("code").notEmpty().withMessage("Code is required")
];

const resetPasswordValidator = [
    check("email").notEmpty().withMessage("Email is required").isEmail().withMessage("Invalid email"),
    check("password")
        .notEmpty().withMessage("Password is required")
        .isLength({min: 6}).withMessage("password should be at least 6 characters long!"),
];

const changePasswordValidator = [
    check("oldPassword").notEmpty().withMessage("Old password is required"),
    check("password")
        .notEmpty().withMessage("Password is required")
        .isLength({min: 6}).withMessage("password should be at least 6 characters long!"),
];

const updateProfileValidator = [
    check("email").custom(async(email) => {
        if(email){
            const isValidEmail = validateEmail(email);
            if(!isValidEmail){
                throw "Invalid Email";
            }
        }
    }),
];

module.exports = { signupValidator, signinValidator, emailValidator, userValidator, resetPasswordValidator, changePasswordValidator, updateProfileValidator };