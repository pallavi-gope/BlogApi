const path = require("path");
const validateExtension = require('../validators/file_validator');
const uploadFileToFolder = require('../utils/uploadFile');
const { File, User } = require("../models");
const fs = require('fs');

const uploadFile = async(req, res, next) => {
    try{
        const file = req.file;
        const { _id } = req.user;
        if(!file){
            res.code = 400;
            throw new Error("File not selected");
        }
        const user = await User.findById(_id);
        if(!user){
            res.code = 404;
            throw new Error("User not found");
        }
        const ext = path.extname(file.originalname);
        const isValidExtension = validateExtension(ext);
        if(!isValidExtension){
            res.code = 400;
            throw new Error("Only .jpg, .jpeg, .png, .pdf formats are allowed!");
        }
        const uploadDetails = await uploadFileToFolder(file);
        const fl = new File({
            key: uploadDetails.key,
            url: uploadDetails.relativePath,
            size: uploadDetails.fileSize,
            mimeType: uploadDetails.mimeType,
            createdBy: _id 
        });
        await fl.save();
        res.status(200).json({code: 200, status:true, message: "File uploaded successfully", data: {uploadDetails, _id: fl._id}});
    }catch(error){
        next(error);
    }
}

const deleteFile = async(req, res, next) => {
    try{
        const { id } = req.params;
        const file = await File.findById(id);
        if(!file){
            res.code = 404;
            throw new Error("File not found!");
        }
        const file_path = "../uploads/"+file.url;
        const filePath = path.join(__dirname, file_path);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        await File.findByIdAndDelete(id);
        res.status(200).json({code: 200, status: true, message: "File deleted successfully"});
    } catch(error){
        next(error);
    }
}
module.exports = { uploadFile, deleteFile };