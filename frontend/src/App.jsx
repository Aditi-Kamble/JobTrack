
import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [stats, setStats] = useState({
        totalApplications: 0,
        interviews: 0,
        selected: 0,
        rejected: 0
    });

    const [jobs, setJobs] = useState([]);

    const [formData, setFormData] = useState({
        companyName: "",
        jobRole: "",
        applicationDate: "",
        status: "Applied",
        description: ""
    });

    const [message, setMessage] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    // Fetch Dashboard Statistics
    const fetchStats = async () => {
        try {
            const response = await fetch(
                "http://localhost:5000/api/jobs/stats"
            );

            const result = await response.json();

            if (result.success) {
                setStats(result.data);
            }
        } catch (error) {
            console.error("Error fetching statistics:", error);
        }
    };

    // Fetch Job Applications with Search and Filter
    const fetchJobs = async (search = "", status = "") => {
        try {
            const params = new URLSearchParams();

            if (search) {
                params.append("search", search);
            }

            if (status) {
                params.append("status", status);
            }

            const response = await fetch(
                "http://localhost:5000/api/jobs?" + params.toString()
            );

            const result = await response.json();

            if (result.success) {
                setJobs(result.data);
            }

        } catch (error) {
            console.error("Error fetching jobs:", error);
        }
    };
    
    // Fetch data when component loads
        useEffect(() => {
        fetchStats();
        fetchJobs();
    }, []);

    // Handle Form Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Add or Update Application
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const url = editingId
                 ? "http://localhost:5000/api/jobs/" + editingId
                : "http://localhost:5000/api/jobs";

            const response = await fetch(url, {
                method: editingId ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                setMessage(
                    editingId
                        ? "Application updated successfully!"
                        : "Application added successfully!"
                );

                setFormData({
                    companyName: "",
                    jobRole: "",
                    applicationDate: "",
                    status: "Applied",
                    description: ""
                });

                setEditingId(null);

                fetchStats();
                fetchJobs();
            } else {
                setMessage(result.message || "Operation failed.");
            }
        } catch (error) {
            console.error("Error saving application:", error);
            setMessage("Server error. Please try again.");
        }
    };

    // Edit Application
    const handleEdit = (job) => {
        setFormData({
            companyName: job.companyName,
            jobRole: job.jobRole,
            applicationDate: job.applicationDate
                ? job.applicationDate.split("T")[0]
                : "",
            status: job.status,
            description: job.description || ""
        });

        setEditingId(job._id);
        setMessage("You are editing an application.");
        
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Cancel Edit
    const handleCancelEdit = () => {
        setFormData({
            companyName: "",
            jobRole: "",
            applicationDate: "",
            status: "Applied",
            description: ""
        });

        setEditingId(null);
        setMessage("");
    };

    // Delete Application
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await fetch(
                 "http://localhost:5000/api/jobs/" + id,
                {
                     method: "DELETE"
                }
        );

            const result = await response.json();

            if (response.ok && result.success) {
                setMessage("Application deleted successfully!");

                fetchStats();
                fetchJobs();
            } else {
                setMessage(result.message || "Failed to delete application.");
            }
        } catch (error) {
            console.error("Error deleting application:", error);
            setMessage("Server error. Please try again.");
        }
    };

    const dashboardStats = [
        {
            title: "Total Applications",
            count: stats.totalApplications,
            color: "#2563eb"
        },
        {
            title: "Interviews",
            count: stats.interviews,
            color: "#d97706"
        },
        {
            title: "Selected",
            count: stats.selected,
            color: "#16a34a"
        },
        {
            title: "Rejected",
            count: stats.rejected,
            color: "#dc2626"
        }
    ];

    return (
        <div className="app">

            <h1>JobTrack</h1>
            <p>Track your job applications in one place.</p>

            {/* Dashboard Statistics */}
            <div className="stats-container">
                {dashboardStats.map((item, index) => (
                    <div className="stat-card" key={index}>
                        <h3>{item.title}</h3>
                        <h2 style={{ color: item.color }}>
                            {item.count}
                        </h2>
                    </div>
                ))}
            </div>

            {/* Add / Edit Application Form */}
            <div className="form-container">

                <h2>
                    {editingId
                        ? "Edit Application"
                        : "Add New Application"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Company Name</label>
                        <input
                            type="text"
                            name="companyName"
                            placeholder="Enter company name"
                            value={formData.companyName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Job Role</label>
                        <input
                            type="text"
                            name="jobRole"
                            placeholder="Enter job role"
                            value={formData.jobRole}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Application Date</label>
                        <input
                            type="date"
                            name="applicationDate"
                            value={formData.applicationDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Application Status</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Selected">Selected</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            placeholder="Enter additional details"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                        />
                    </div>

                    <button type="submit">
                        {editingId
                            ? "Update Application"
                            : "Add Application"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            onClick={handleCancelEdit}
                            className="cancel-btn"
                        >
                            Cancel
                        </button>
                    )}

                    {message && <p>{message}</p>}

                </form>
            </div>

            {/* Applications List */}
            <div className="applications-container">

                <h2>My Job Applications</h2>
                    
                    {/* Search and Filter Section */}
                    <div className="search-filter-container">

                        <input
                            type="text"
                            placeholder="Search by company or job role..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="">All Status</option>
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Selected">Selected</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                        <button
                            type="button"
                            onClick={() => fetchJobs(searchTerm, statusFilter)}
                        >
                            Search
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setSearchTerm("");
                                setStatusFilter("");
                                fetchJobs("", "");
                            }}
                        >
                            Clear
                        </button>

                    </div>

                {jobs.length === 0 ? (
                    <p>No job applications found.</p>
                ) : (
                    <div className="table-container">

                        <table>
                            <thead>
                                <tr>
                                    <th>Company</th>
                                    <th>Job Role</th>
                                    <th>Application Date</th>
                                    <th>Status</th>
                                    <th>Description</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {jobs.map((job) => (
                                    <tr key={job._id}>

                                        <td>{job.companyName}</td>

                                        <td>{job.jobRole}</td>

                                        <td>
                                            {new Date(
                                                job.applicationDate
                                            ).toLocaleDateString("en-IN")}
                                        </td>

                                        <td>
                                            <span className={"status " + job.status.toLowerCase()}>
                                                {job.status}
                                            </span>
                                        </td>

                                        <td>{job.description || "-"}</td>

                                        <td>
                                            <button
                                                type="button"
                                                onClick={() => handleEdit(job)}
                                                className="edit-btn"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDelete(job._id)}
                                                className="delete-btn"
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>

                    </div>
                )}

            </div>

        </div>
    );
}

export default App;
