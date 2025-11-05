const notFound = (req, res, next) => {
    res.status(404).json({code:404, status: false, message: "Path not found!"});
};

module.exports = notFound;