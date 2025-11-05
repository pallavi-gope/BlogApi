const { check, param } = require("express-validator");
const mongoose = require("mongoose");

const addCategoryValidator = [
    check("title").optional({ checkFalsy: false }).notEmpty().withMessage("Title is required"),
    check("*.title").optional({ checkFalsy: false }).notEmpty().withMessage("Title is required for all categories"),
];

const idValidator = [
    param("id").custom(async(id) => {
        if(id && !mongoose.Types.ObjectId.isValid(id)){
            throw "Invalid category id";
        }
    })
];
module.exports = { addCategoryValidator, idValidator };