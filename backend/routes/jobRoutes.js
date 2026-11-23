
const express = require("express");

const router = express.Router();

const {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

const {
    protect,
    authorizeRoles
} = require("../middlewares/authMiddleware");

// Create Job - Recruiter only
router.post("/", protect, authorizeRoles("recruiter"), createJob);

// Get All Jobs - Public
router.get("/", getAllJobs);

// Get Single Job - Public
router.get("/:id", getJobById);

// Update Job - Recruiter only
router.put("/:id", protect, authorizeRoles("recruiter"), updateJob);

// Delete Job - Recruiter only
router.delete("/:id", protect, authorizeRoles("recruiter"), deleteJob);

module.exports = router;
