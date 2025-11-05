const path = require("path");
const fs = require('fs');
const generateCode = require("./generatCode");

const uploadFileToFolder = async(file) => {
    try{
        const originalName = file.originalname;
        const extension = path.extname(originalName);
        const finalFile = `${generateCode(12)}_${Date.now()}${extension}`;
        const fileSize = file.size;
        const mimeType = file.mimetype;

        const uploaddir = path.join(__dirname, "../uploads");
          if (!fs.existsSync(uploaddir)) {
            fs.mkdirSync(uploaddir, { recursive: true });
        }
        const filePath = path.join(uploaddir, finalFile);
        fs.writeFileSync(filePath, file.buffer);
        return {
            filename: finalFile,
            fullPath: filePath,
            relativePath: `${finalFile}`,
            fileSize: fileSize,
            mimeType: mimeType
        };
    } catch(error){
        console.error("File upload failed:", error);
        throw error;
    }
}
module.exports = uploadFileToFolder;