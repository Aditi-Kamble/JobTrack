const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },

        jobRole: {
            type: String,
            required: [true, "Job role is required"],
            trim: true
        },

        applicationDate: {
            type: Date,
            required: [true, "Application date is required"]
        },

        status: {
            type: String,
            enum: ["Applied", "Interview", "Selected", "Rejected"],
            default: "Applied"
        },

        description: {
            type: String,
            trim: true,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;