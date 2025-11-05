const express = require('express');
const validate = require('../validators/validate');
const isAuth = require('../middlewares/isAuth');
const isAdmin = require('../middlewares/isAdmin');
const { PostController } = require('../controllers'); 
const { addPostValidator, updatePostValidator, idValidator } = require('../validators/post_validator');
const router = express.Router();

router.post("/add", isAuth, isAdmin, addPostValidator, validate, PostController.addPost);
router.put("/update/:id", isAuth, isAdmin, updatePostValidator, idValidator, validate, PostController.updatePost);
router.delete("/delete/:id", isAuth, isAdmin, idValidator, validate, PostController.deletePost);
router.get("/", isAuth, isAdmin, PostController.getPosts);
router.get("/:id", isAuth, isAdmin, idValidator, validate, PostController.getPostById);

module.exports = router;