const mongoose = require('mongoose');
const { connectURL } = require('../config/keys');

const mongodbConnection = async() => {
    try{
        await mongoose.connect(connectURL);
        console.log("Database connection successful!");
    }catch(error){
        console.log(error.message);
    }
}

module.exports = mongodbConnection;