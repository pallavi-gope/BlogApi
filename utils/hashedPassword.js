const bcryptjs = require('bcryptjs');

const hashedPassword = (password) => {
    return new Promise((resolve, reject) => {
        bcryptjs.genSalt(12, (error, salt) => {
            if(error){
                return reject(error);
            }
            bcryptjs.hash(password, salt, (error, hash) => {
                if(error){
                    return reject(error);
                }
                resolve(hash);
            });
        });
    });
};

module.exports = hashedPassword;