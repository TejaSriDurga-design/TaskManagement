const errorHandler = (err, req, res, next) => {

    let statusCode = err.status || 500;

    if (err.name === 'ValidationError' || err.name === 'CastError') {
        statusCode = 400;
    }

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });

};

module.exports = errorHandler;