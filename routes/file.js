const express = require('express');
const isAuth = require('../middlewares/isAuth');
const isAdmin = require('../middlewares/isAdmin');
const { FileController } = require('../controllers');
const upload = require('../middlewares/upload');
const { idValidator } = require('../validators/category_validator');
const validate = require('../validators/validate');
const router = express.Router();

router.post('/upload', upload.single("image"), isAuth, isAdmin, FileController.uploadFile); // single file uploading
// router.post('/upload', isAuth, isAdmin, upload.array("image", 3), FileController.uploadFile); // multiple file uploading (3 files)
router.delete('/delete/:id', isAuth, isAdmin, idValidator, validate, FileController.deleteFile);


module.exports = router;