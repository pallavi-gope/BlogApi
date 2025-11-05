const { Post, File, Category } = require("../models");

const addPost = async (req, res, next) => {
    try{
        const { title, desc, category, file } = req.body;
        const { _id } = req.user;
        if(file){
            const isFileExists = await File.findById(file);
            if(!isFileExists){
                res.code = 404;
                throw new Error(("File not found"));
            }
        }
        if(category){
            const isCategoryExists = await Category.findById(category);
            if(!isCategoryExists){
                res.code = 404;
                throw new Error("Category not found");
            }
        }
        const newPost = new Post({
            title: title,
            desc: desc,
            category: category,
            file: file,
            updatedBy: _id,
        });        
        await newPost.save();
        res.status(200).json({ code: 200, status: true, message: "Post created successfully" });
    }catch(error){
        next(error);
    }
}

const updatePost = async (req, res, next) => {
    try{
        const { id } = req.params;
        const { title, desc, category, file } = req.body;
        const { _id } = req.user;
        if(file){
            const isFileExists = await File.findById(file);
            if(!isFileExists){
                res.code = 404;
                throw new Error(("File not found"));
            }
        }
        if(category){
            const isCategoryExists = await Category.findById(category);
            if(!isCategoryExists){
                res.code = 404;
                throw new Error("Category not found");
            }
        }
        const post = await Post.findById(id);
        if(!post){
            res.code = 404;
            throw new Error("Post not found");
        }
        post.title = title ? title : post.title;
        post.desc = desc ? desc : post.desc;
        post.file = file ? file : post.file;
        post.category = category ? category : post.category;
        post.updatedBy = _id;
        await post.save();
        res.status(200).json({code: 200, status: true, message: "Post updated successfully", data: post});
    }catch(error){
        next(error);
    }
}

const deletePost = async (req, res, next) => {
    try{
        const { id } = req.params;
        const post = await Post.findById(id);
        if(!post){
            res.code = 404;
            throw new Error("Post not found");
        }
        await Post.findByIdAndDelete(id);
        res.status(200).json({code: 200, status: true, message: "Post deleted successfully"});
    }catch(error){
        next(error);
    }
}

const getPosts = async (req, res, next) => {
    try{
        const { page, size, q, category } = req.query;
        const sizeNumber = parseInt(size) || 10;
        const pageNumber = parseInt(page) || 1;
        let query = {};
        if(q){
            const search = new RegExp(q, "i");
            query = {
                $or: [{title: search}]
            };
        }
        if(category){
            query = {...query, category};
        }

        const total = await Post.countDocuments(query);
        const pages = Math.ceil(total/sizeNumber);

        const posts = await Post.find(query).sort({updatedAt: -1})
            .skip((pageNumber - 1)*sizeNumber).limit(sizeNumber)
            .populate("file").populate("category")
            .populate("updatedBy", "-password -forgetPasswordCode -verificationCode");
        res.status(200).json({code: 200, status: true, message: "Post List", data: {posts, total, pages}});
    }catch(error){
        next(error);
    }
}

const getPostById = async (req, res, next) => {
    try{
        const { id } = req.params;
        const post = await Post.findById(id).populate("file").populate("category")
            .populate("updatedBy", "-password -forgetPasswordCode -verificationCode");
        if(!post){
            res.code = 404;
            throw new Error("Post not found");
        }
        res.status(200).json({code: 200, status: true, message: "Post List", data: post}); 
    }catch(error){
        next(error);
    }
}

module.exports = { addPost, updatePost, deletePost, getPosts, getPostById };