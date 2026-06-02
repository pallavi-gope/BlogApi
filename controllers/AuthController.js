const { File } = require("../models");
const User = require("../models/User");
const comparePassword = require("../utils/comparePassword");
const generateCode = require("../utils/generatCode");
const generateToken = require("../utils/generateToken");
const hashedPassword = require("../utils/hashedPassword");
const sendEmail = require("../utils/sendEmail");

const signup = async(req, res, next) => {
    try{
        // res.code = 400;
        // throw new Error("test error"); //testing error middleware
        const {name, email, password, role} = req.body;
        // if(!name){
        //     res.code = 400;
        //     throw new Error("Name is required");
        // }
        // if(!email){
        //     res.code = 400;
        //     throw new Error("Eamil is required");
        // }
        // if(!password){
        //     res.code = 400;
        //     throw new Error("Password is required");
        // }
        // if(password.length < 6){
        //     res.code = 400;
        //     throw new Error("Password should be 6 characters long");
        // }
        const isEmailExists = await User.findOne({email: email});
        if(isEmailExists){
            res.code = 400;
            throw new Error("Email already exists");
        }
        const hashedPwd = await hashedPassword(password);
        const newUser = new User({name, email, password: hashedPwd, role});

        await newUser.save();
        res.status(201).json({ 
            code: 201, 
            status: true, 
            message: "User Registered Successfully!"
        });
    }catch(error){
        next(error);
    }
}

const signin = async(req, res, next) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            res.code = 401;
            throw new Error("Invalid Credentials!");
        }
        const match_password = comparePassword(password, user.password);
        if(!match_password){
            res.code = 401;
            throw new Error("Invalid Credentials!");
        }

        const token = generateToken(user);

        user.password = undefined;
        res.status(200).json({
            code: 200, 
            status: true, 
            message: "User signin successfully!", 
            data: {token, user}
        });
    }catch(error){
        next(error);
    }
}

const verifyCode = async(req, res, next) => {
    try{
        const {email} = req.body;
        const user = await User.findOne({email});
        if(!user){
            res.code = 404;
            throw new Error("User not found!");
        }
        if(user.isVerified){
            res.code = 400;
            throw new Error("User already verified!");
        }

        const code = generateCode(6);
        user.verificationCode = code;
        await user.save();

        //send email
        await sendEmail({
            emailTo: user.email,
            subject: "Email Verification Code",
            code: code,
            content: "Use the below code to Verify your account"
        });

        res.status(200).json({code: 200, status: true, message: "Verification code sent Successfully!"});
    }catch(error){
        next(error);
    }
}

const verifyUser = async(req, res, next) => {
    try{
        const {email, code} = req.body;
        const user = await User.findOne({email});
        if(!user){
            res.code = 404;
            throw new Error("User not found");
        }
        if(user.verificationCode !== code){
            res.code = 400;
            throw new Error("Invalid code");
        }
        user.isVerified = true;
        user.verificationCode = null;
        await user.save();
        res.status(200).json({code: 200, status: true, message: "User verified successfully"});
    } catch(error){
        next(error);
    }
}

const forgetPassword = async(req, res, next) => {
    try{
        const { email } = req.body;
        const user = await User.findOne({email});
        if(!user){
            res.code = 404;
            throw new Error("User not found");
        }
        const code = generateCode(6);
        user.forgetPasswordCode = code;
        await user.save();

        await sendEmail({
            emailTo: user.email,
            subject: "Forgot Password Code",
            code,
            content: "Change your password"
        });
        res.status(200).json({ code: 200, status: true, message: "Forgot password code sent successfully!" });
    }catch(error){
        next(error);
    }
}

const resetPassword = async(req, res, next) => {
    try{
        const { email, code, password } = req.body;
        const user = await User.findOne({email});
        if(!user){
            res.code = 404;
            throw new Error("User not found");
        }
        if(user.forgetPasswordCode !== code){
            res.code = 400;
            throw new Error("Invalid code");
        }
        const hashedPwd = await hashedPassword(password);
        user.password = hashedPwd;
        user.forgetPasswordCode = null
        await user.save();
        res.status(200).json({code: 200, status: true, message: "Password recovered successfully!"});
    }catch(error){
        next(error);
    }
}

const changePassword = async(req, res, next) => {
    try{
        const { oldPassword, password } = req.body;
        const {_id} = req.user;
        
        const user = await User.findOne({_id});
        if(!user){
            res.code = 404;
            throw new Error("User not found!");
        }
        const match = await comparePassword(oldPassword, user.password);
        if(!match){
            res.code = 400;
            throw new Error("Old password does not match!");
        }
        if(oldPassword === password){
            res.code = 400;
            throw new Error("New password should not be same as old password!");
        }
        const hashPwd = await hashedPassword(password);
        user.password = hashPwd;
        await user.save();
        res.status(200).json({code: 200, status: true, message: "Password changed successfully"});
    }catch(error){
        next(error);
    }
}

const updateProfile = async(req, res, next) => {
    try{
        const {_id} = req.user;
        const {name, email, profilePic} = req.body;
        const user = await User.findById(_id).select("-password -verificationCode -forgetPasswordCode");
        if(!user){
            res.code = 404;
            throw new Error("User not found!");
        }
        if(email){
            const isUserExists = await User.findOne({email});
            if(isUserExists && isUserExists.email === email && String(isUserExists._id) !== String(user._id)){
                res.code = 400;
                throw new Error("Email already exists");
            }
        }
        if(profilePic){
            const file = await File.findById(profilePic);
            if(!file){
                res.code = 404;
                throw new Error("File not found");
            }
        }
        user.name = name ? name : user.name;
        user.email = email ? email : user.email;
        user.profilePic = profilePic;
        if(email){
            user.isVerified = false;
        }
        await user.save();
        res.status(200).json({code:200, status: true, message: "Profile updated successfully!", data: {user}});
    }catch(error){
        next(error);
    }
}

const currentUser = async(req, res, next) => {
    try{
        const { _id } = req.user;
        const user = await User.findById(_id)
            .select('-password -verificationCode -forgetPasswordCode -createdAt -updatedAt')
            .populate('profilePic');
        if(!user){
            res.code = 404;
            throw new Error("User not found");
        }
        res.status(200).json({code: 200, status: true, message: "User found successfully", data: {user} });
    }catch(error){
        next(error);
    }
}

module.exports = { signup, signin, verifyCode, verifyUser, forgetPassword, resetPassword, changePassword, updateProfile, currentUser };