import React, { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useReports } from "../hooks/useReport";
import { toast } from "react-toastify";
import ReportDetailsModal from "../components/ReportDetailsModal";
import "../styles/TechnicianDashboard.scss";

const TechnicianDashboard = () => {
  const { user, logout } = useAuth();
  const { reports, fetchReports, reportLoading, error, updateReport } = useReports();

  const [filteredReports, setFilteredReports] = useState([]);
  const [completedReports, setCompletedReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  
  // State for inline progress updates
  const [updatingReports, setUpdatingReports] = useState({});
  const [progressUpdates, setProgressUpdates] = useState({});
  const [feedbackUpdates, setFeedbackUpdates] = useState({});

  // Filter states
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadReports();
  }, []);

  useEffect(() => {
    filterReports();
  }, [reports, priorityFilter, statusFilter, searchTerm]);

  const loadReports = async () => {
    await fetchReports();
  };

  const filterReports = () => {
    let filtered = reports;

    // Filter out resolved reports (where progress is "Resolved" AND is_resolved is true)
    filtered = filtered.filter(report => 
      !(report.progress === "Resolved" && report.is_resolved === true)
    );

    // Filter by priority
    if (priorityFilter !== "All") {
      filtered = filtered.filter(
        (report) => report.priority === priorityFilter
      );
    }

    // Filter by status
    if (statusFilter !== "All") {
      filtered = filtered.filter((report) => report.progress === statusFilter);
    }

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (report) =>
          report.title.toLowerCase().includes(term) ||
          report.location.toLowerCase().includes(term)
      );
    }

    setFilteredReports(filtered);

    // Set completed reports (Resolved with is_resolved true, or Closed)
    const completed = reports.filter(
      (report) => 
        (report.progress === "Resolved" && report.is_resolved === true) 
    );
    setCompletedReports(completed);
  };

  const openReportModal = (report) => {
    setSelectedReport(report);
    setShowReportModal(true);
  };

  const closeReportModal = () => {
    setSelectedReport(null);
    setShowReportModal(false);
  };

  const handleAcceptReport = async (reportId) => {
    try {
      const form = new FormData();
      form.append("progress", "In progress");
      
      console.log("Accepting report:", reportId);
      const result = await updateReport(reportId, form);
      
      if (result.success) {
        await fetchReports();
        toast.success("Report accepted and marked as In Progress!");
      } else {
        toast.error("Failed to accept report. Please try again.");
      }
    } catch (error) {
      console.error("Error accepting report:", error);
      toast.error("Error accepting report. Please try again.");
    }
  };


  const handleModalUpdateProgress = async (reportId, progress, feedback) => {
    try {
      const form = new FormData();
      form.append("progress", progress);
      
      if (feedback && feedback.trim()) {
        form.append("internal_notes", feedback.trim());
      }

      const result = await updateReport(reportId, form);
      if (result.success) {
        await fetchReports();
        toast.success("Report progress updated successfully!");
        return true;
      } else {
        toast.error("Failed to update progress. Please try again.");
        return false;
      }
    } catch (error) {
      console.error("Error updating progress:", error);
      toast.error("Error updating progress. Please try again.");
      return false;
    }
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "priority-high";
      case "medium":
        return "priority-medium";
      case "low":
        return "priority-low";
      case "critical":
        return "priority-critical";
      default:
        return "priority-medium";
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Resolved":
        return "status-resolved";
      case "Closed":
        return "status-closed";
      case "In progress":
        return "status-in-progress";
      case "Under review":
        return "status-under-review";
      case "Unresolved":
        return "status-unresolved";
      default:
        return "status-under-review";
    }
  };

  const handleLogout = async () => {
      await logout();
      toast.success("Log out successful!");
      navigate("/");
    };
  // Calculate dashboard stats
  const totalTasks = reports.length;
  const completedTasks = completedReports.length;
  const pendingTasks = totalTasks - completedTasks;

  if (reportLoading) {
    return <div className="loading">Loading your dashboard...</div>;
  }

  return (
    <div className="technician-dashboard">
      {/* Header Section */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="welcome-section">
            <h1>Technician Dashboard</h1>
            <p className="welcome-message">
              Welcome, {user?.first_name|| "Technician"}
            </p>
          </div>

          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">

        <div className="stats-section">
            <div className="stat-card">
              <div className="stat-number">{totalTasks}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{completedTasks}</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{pendingTasks}</div>
              <div className="stat-label">Pending</div>
            </div>
          </div>

        {/* Active Reports Section */}
        <div className="reports-container"><section className="reports-section">
          <div className="section-header">
            <h2>Assigned Reports ({filteredReports.length})</h2>
            <div className="filters-search">
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="filter-select"
              >
                <option value="All">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="filter-select"
              >
                <option value="All">All Status</option>
                <option value="Under review">Under Review</option>
                <option value="In progress">In Progress</option>
              </select>

              <div className="search-bar">
                <input
                  type="text"
                  placeholder="Search by title or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <span className="search-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 14 14"
                    height="14"
                    width="14"
                  >
                    <path
                      fill="#000000"
                      fillRule="evenodd"
                      d="M1.25 6c0 -2.62335 2.12665 -4.75 4.75 -4.75S10.75 3.37665 10.75 6 8.62335 10.75 6 10.75 1.25 8.62335 1.25 6ZM6 0C2.68629 0 0 2.68629 0 6s2.68629 6 6 6c1.20461 0 2.3263 -0.355 3.26617 -0.9661l2.60003 2.6001c0.4881 0.4881 1.2796 0.4881 1.7678 0 0.4881 -0.4882 0.4881 -1.2797 0 -1.7678l-2.6001 -2.60003C11.645 8.3263 12 7.20461 12 6c0 -3.31371 -2.68629 -6 -6 -6Z"
                      clipRule="evenodd"
                      strokeWidth="1"
                    ></path>
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Reports List */}
          <div className="reports-list">
            {filteredReports.length === 0 ? (
              <div className="no-reports">
                <p>No reports found matching your criteria.</p>
              </div>
            ) : (
              <div className="reports-grid">
                {filteredReports.map((report) => (
                  <div key={report.id} className="report-card">
                    <div className="report-card-header">
                      <div className="report-title-section">
                        <h3 className="report-title">{report.title}</h3>
                      </div>
                      <div className="report-badges">
                        <span
                          className={`priority-badge ${getPriorityBadgeClass(
                            report.priority
                          )}`}
                        >
                          {report.priority}
                        </span>
                        <span
                          className={`status-badge ${getStatusBadgeClass(
                            report.progress
                          )}`}
                        >
                          {report.progress}
                        </span>
                      </div>
                    </div>

                    <p className="report-description">
                      {report.description.length > 100
                        ? `${report.description.substring(0, 100)}...`
                        : report.description}
                    </p>

                    <div className="report-meta">
                      <div className="meta-item">
                        <span className="meta-label">Location:</span>
                        <span className="meta-value">{report.location}</span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-label">Submitted:</span>
                        <span className="meta-value">
                          {new Date(report.submitted_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="report-actions">
                      {/* Accept Button - Only show for "Under review" status */}
                      {report.progress === "Under review" && (
                        <button
                          onClick={() => handleAcceptReport(report.id)}
                          className="accept-btn"
                        >
                          Accept Report
                        </button>
                      )}
                      
                      {/* View Details Button - Always show */}
                      <button
                        onClick={() => openReportModal(report)}
                        className="view-btn"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Completed Reports Section */}
        <section className="completed-section">
          <div className="section-header">
            <h2>Completed Reports ({completedReports.length})</h2>
          </div>

          <div className="completed-list">
            {completedReports.length === 0 ? (
              <div className="no-reports">
                <p>No completed reports yet.</p>
              </div>
            ) : (
              <div className="completed-grid">
                {completedReports.map((report) => (
                  <div key={report.id} className="completed-card">
                    <div className="completed-card-header">
                      <h4>{report.title}</h4>
                      <span
                        className={`status-badge ${getStatusBadgeClass(
                          report.progress
                        )}`}
                      >
                        {report.progress}
                      </span>
                    </div>
                    <p className="completed-description">
                      {report.description.length > 80
                        ? `${report.description.substring(0, 80)}...`
                        : report.description}
                    </p>
                    <div className="completed-meta">
                      <span className="completed-location">
                      {report.location}
                      </span>
                      <span className="completed-date">
                        {report.progress === "Resolved" ? "Resolved" : "Closed"}:{" "}
                        {new Date(report.updated_at).toLocaleDateString()}
                      </span>
                    </div>
                    <button
                      onClick={() => openReportModal(report)}
                      className="view-btn-small"
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section></div>
        
      </main>

      {showReportModal && (
        <ReportDetailsModal
          selectedReport={selectedReport}
          onClose={closeReportModal}
          getPriorityBadgeClass={getPriorityBadgeClass}
          getStatusBadgeClass={getStatusBadgeClass}
          onUpdateProgress={handleModalUpdateProgress}
        />
      )}
    </div>
  );
};

export default TechnicianDashboard;