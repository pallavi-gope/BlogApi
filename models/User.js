const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: { type: Number, default: 3 }, //1 = Super admin, 2 = normal admin, 3 = normal user
    verificationCode : { type: String },
    forgetPasswordCode: {type: String},
    isVerified: { type: Boolean, default: false },
    profilePic: {type: mongoose.Types.ObjectId, ref: "File"} //ref should be model name
}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

module.exports = User;