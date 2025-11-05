const express = require('express');
const { CategoryController } = require('../controllers');
const { addCategoryValidator, idValidator } = require('../validators/category_validator');
const validate = require('../validators/validate');
const isAuth = require('../middlewares/isAuth');
const isAdmin = require('../middlewares/isAdmin');
const router = express.Router();

router.post('/add-category', isAuth, isAdmin, addCategoryValidator, validate, CategoryController.addCategory);
router.put('/update-category/:id', isAuth, isAdmin, idValidator, validate, CategoryController.updateCategory);
router.delete('/delete-category/:id', isAuth, isAdmin, idValidator, validate, CategoryController.deleteCategory);
router.get('/', isAuth, CategoryController.getCategories);
router.get('/:id', isAuth, idValidator, validate, CategoryController.getCategory);

module.exports = router;