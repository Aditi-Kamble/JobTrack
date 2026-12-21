const Job = require("../models/Job");

// 1. Add New Job Application
const addJob = async (req, res) => {
    try {
        const {
            companyName,
            jobRole,
            applicationDate,
            status,
            description
        } = req.body;

        const newJob = await Job.create({
            companyName,
            jobRole,
            applicationDate,
            status,
            description
        });

        res.status(201).json({
            success: true,
            message: "Job application added successfully",
            data: newJob
        });

    } catch (error) {

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Server error. Please try again."
        });
    }
};


// 2. Get All Job Applications
const getAllJobs = async (req, res) => {
    try {
        const { search, status } = req.query;

        const filter = {};

        // Search by company name or job role
        if (search) {
            const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            filter.$or = [
                { companyName: { $regex: escapedSearch, $options: "i" } },
                { jobRole: { $regex: escapedSearch, $options: "i" } }
            ];
        }

        // Filter by application status
        if (status) {
            const validStatuses = [
                "Applied",
                "Interview",
                "Selected",
                "Rejected"
            ];

            if (!validStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid status"
                });
            }

            filter.status = status;
        }

        const jobs = await Job.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. Get Single Job Application
const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        res.status(200).json({
            success: true,
            data: job
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid job application ID"
            });
        }

        res.status(500).json({
            success: false,
            message: "Server error. Please try again."
        });
    }
};

// 4. Update Job Application
const updateJob = async (req, res) => {
    try {
        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedJob) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Job application updated successfully",
            data: updatedJob
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid job application ID"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Server error. Please try again."
        });
    }
};

// 5. Delete Job Application
const deleteJob = async (req, res) => {
    try {
        const deletedJob = await Job.findByIdAndDelete(req.params.id);

        if (!deletedJob) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Job application deleted successfully"
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid job application ID"
            });
        }

        res.status(500).json({
            success: false,
            message: "Server error. Please try again."
        });
    }
};


// 6. Get Job Application Statistics
const getJobStats = async (req, res) => {
    try {
        const totalApplications = await Job.countDocuments();

        const interviews = await Job.countDocuments({
            status: "Interview"
        });

        const selected = await Job.countDocuments({
            status: "Selected"
        });

        const rejected = await Job.countDocuments({
            status: "Rejected"
        });

        res.status(200).json({
            success: true,
            data: {
                totalApplications,
                interviews,
                selected,
                rejected
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob,
    getJobStats
};