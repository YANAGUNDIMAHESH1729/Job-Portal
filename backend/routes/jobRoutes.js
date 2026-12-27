
const express = require("express");

const router = express.Router();

const {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob,
    applyForJob,
    getMyApplications,
    getApplicantsForRecruiter,
    updateApplicationStatus
} = require("../controllers/jobController");

const {
    protect,
    authorizeRoles
} = require("../middlewares/authMiddleware");

// Create Job - Recruiter only
router.post("/", protect, authorizeRoles("recruiter"), createJob);

// Get All Jobs - Public
router.get("/", getAllJobs);

// Applications - Job seekers only
router.get("/applications/mine", protect, authorizeRoles("jobseeker"), getMyApplications);
router.get("/applications/received", protect, authorizeRoles("recruiter"), getApplicantsForRecruiter);
router.patch("/applications/:applicationId/status", protect, authorizeRoles("recruiter"), updateApplicationStatus);
router.post("/:id/apply", protect, authorizeRoles("jobseeker"), applyForJob);

// Get Single Job - Public
router.get("/:id", getJobById);

// Update Job - Recruiter only
router.put("/:id", protect, authorizeRoles("recruiter"), updateJob);

// Delete Job - Recruiter only
router.delete("/:id", protect, authorizeRoles("recruiter"), deleteJob);

module.exports = router;
