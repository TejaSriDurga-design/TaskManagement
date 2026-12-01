const jwt = require('jsonwebtoken');
const User = require('../models/User');
const protect = async (req, res, next) => {
    try {

            const authHeader = req.headers.authorization;
            console.log("1. Authentication middleware reached");
           if (!authHeader || !authHeader.startsWith('Bearer ')) {
                     return res.status(401).json({
                         message: 'Not authorized, token missing'
              });
            }
            const token = authHeader.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            console.log("2. Token verified successfully");
            const user = await User.findById(decoded.id).select('-password');
            console.log("3. User fetched successfully");
            if (!user) {
    return res.status(401).json({
        message: 'Not authorized, user not found'
    });
}
  req.user = user;

console.log("4. Moving to task controller");

next();

    }catch (error) {
         if (
            error.name === 'JsonWebTokenError' ||
            error.name === 'TokenExpiredError'
        ) {
            return res.status(401).json({
                message: 'Not authorized, invalid or expired token'
            });
        }

        next(error);
    }
};

module.exports = { protect };