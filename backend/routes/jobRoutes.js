const express = require("express");

const router = express.Router();

const {
    addJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob,
    getJobStats
} = require("../controllers/jobController");

// Get job application statistics
router.get("/stats", getJobStats);

// Add new job application
router.post("/", addJob);

// Get all job applications
router.get("/", getAllJobs);

// Get single job application
router.get("/:id", getJobById);

// Update job application
router.put("/:id", updateJob);

// Delete job application
router.delete("/:id", deleteJob);

module.exports = router;