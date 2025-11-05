const mongoose = require('mongoose');

const fileSchema = mongoose.Schema({
    url: {type: String, require: true},
    size: {type: Number},
    mimeType: {type: String},
    createdBy: {type: mongoose.Types.ObjectId, ref: "User"}
}, {timestamps: true});

const File = mongoose.model("File", fileSchema);
module.exports = File;