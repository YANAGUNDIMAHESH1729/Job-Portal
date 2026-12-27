const Job = require("../models/Job");
const Application = require("../models/Application");

const applyForJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    const application = await Application.create({
      job: job._id,
      applicant: req.user._id,
      coverLetter: req.body.coverLetter || "",
    });
    return res.status(201).json({ message: "Application submitted successfully", application });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "You have already applied for this job" });
    if (error.name === "ValidationError") return res.status(400).json({ message: error.message });
    return res.status(500).json({ message: error.message });
  }
};

const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate({ path: "job", populate: { path: "postedBy", select: "name" } })
      .sort({ createdAt: -1 });
    return res.status(200).json({ applications });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getApplicantsForRecruiter = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id }).select("_id");
    const applications = await Application.find({ job: { $in: jobs.map((job) => job._id) } })
      .populate("applicant", "name email")
      .populate("job", "title company location")
      .sort({ createdAt: -1 });
    return res.status(200).json({ applications });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const allowedStatuses = ["Submitted", "Reviewed", "Shortlisted", "Rejected"];
    if (!allowedStatuses.includes(req.body.status)) {
      return res.status(400).json({ message: "Choose a valid application status" });
    }
    const application = await Application.findById(req.params.applicationId).populate("job", "postedBy");
    if (!application) return res.status(404).json({ message: "Application not found" });
    if (!application.job) return res.status(404).json({ message: "The job for this application is no longer available" });
    if (application.job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You cannot update this application" });
    }
    application.status = req.body.status;
    await application.save();
    return res.status(200).json({ application });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Create Job
const createJob = async (req, res) => {
  try {
    const { title, company, description, location, salary, skills, jobType } =
      req.body;

    const job = await Job.create({
      title,
      company,
      description,
      location,
      salary,
      skills,
      jobType,
      postedBy: req.user._id,
    });

    res.status(201).json({
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate(
      "postedBy",
      "name email",
    );

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You cannot update this job",
      });
    }

    const allowedUpdates = [
      "title",
      "company",
      "description",
      "location",
      "salary",
      "skills",
      "jobType",
    ];

    const updates = {};

    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
    return res.status(400).json({
        message: "No valid fields provided for update"
    });
}

    const updatedJob = await Job.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      message: "Job updated successfully",
      job: updatedJob,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You cannot delete this job",
      });
    }

    await job.deleteOne();

    res.status(200).json({
      message: "Job deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  applyForJob,
  getMyApplications,
  getApplicantsForRecruiter,
  updateApplicationStatus,
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
};
