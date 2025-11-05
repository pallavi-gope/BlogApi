const multer = require('multer');
// const path = require("path");
// const generateCode = require('../utils/generatCode');

// const storage = multer.diskStorage({
//     destination: (req, file, callback) => {
//         callback(null, './uploads');
//     },
//     filename: (req, file, callback) => {
//         const originalName = file.originalname;
//         const extension = path.extname(originalName);
//         const filename = originalName.replace(extension, "");
//         const compressedFilename = filename.split(" ").join("_");
//         const lowercaseFilename = compressedFilename.toLocaleLowerCase();
//         const code = generateCode(12);
//         const finalFile = `${lowercaseFilename}_${code}${extension}`;

//         callback(null, finalFile);
//     }
// });

const upload = multer({
    // storage: storage,
    storage: multer.memoryStorage(),
    limits: {
        fileSize: (1024 * 1024 * 50) // 50MB
    },
    // fileFilter: (req, file, callback) => {
    //     const mimeType = file.mimetype;
    //     if(mimeType === "image/jpg" || mimeType === "image/jpeg" || mimeType === "image/png" || mimeType === "application/pdf"){
    //         callback(null, true);
    //     }else{
    //         callback(new Error("Only .jpg, .jpeg, .png, .pdf formats are allowed!"));
    //     }
    // }
});

module.exports = upload;