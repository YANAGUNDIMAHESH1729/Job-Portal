
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Authentication Middleware
const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        console.log(req.headers);
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Not authorized, token missing"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = user;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};


// Role-Based Authorization Middleware
const authorizeRoles = (...roles) => {
    return (req, res, next) => {

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "You are not authorized"
            });
        }

        next();
    };
};

module.exports = { protect, authorizeRoles };
