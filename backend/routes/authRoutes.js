
const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const {
    protect,
    authorizeRoles
} = require("../middlewares/authMiddleware");

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Protected route
router.get("/profile", protect, (req, res) => {
    res.status(200).json({
        message: "User profile fetched successfully",
        user: req.user
    });
});

// Jobseeker-only route
router.get("/jobseeker", protect, authorizeRoles("jobseeker"), (req, res) => {
    res.json({
        message: "Welcome Job Seeker"
    });
});

// Recruiter-only route
router.get("/recruiter", protect, authorizeRoles("recruiter"), (req, res) => {
    res.json({
        message: "Welcome Recruiter"
    });
});

module.exports = router;
