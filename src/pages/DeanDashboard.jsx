// DeanDashboard.jsx
import React, { useEffect, useState } from "react";
import { useReports } from "../hooks/useReport";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';
import "../styles/DeanDashboard.scss";
import TicketModal from "../components/TicketModal";

export default function DeanDashboard() {
  const { reports, fetchReports, reportLoading, updateReport } = useReports();
  const { user, authLoading, logout } = useAuth();
  const navigate = useNavigate();

  const [selectedReport, setSelectedReport] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [estimatedCost, setEstimatedCost] = useState("");
  const [openReport, setOpenReport] = useState(false);
  const [reportId, setReportId] = useState(null);

  // Fetch reports on component mount
  useEffect(() => {
    fetchDeanReports();
  }, []);

  const fetchDeanReports = async () => {
    await fetchReports(); // This will use the role-based filtering from useReports
  };

  // Filter reports for Dean - only show those pending Dean approval
  const pendingDeanReports = reports.filter(report => 
    report.dean_approval === "PENDING" && report.hod_approval === "APPROVED"
  );

  const handleApproveReport = async (reportId) => {
    try {
      const formData = new FormData();
      formData.append("dean_approval", "APPROVED");
      if (estimatedCost) {
        formData.append("estimated_cost", estimatedCost);
      }

      const result = await updateReport(reportId, formData);
      if (result.success) {
        toast.success("Report approved successfully!");
        await fetchDeanReports();
        setEstimatedCost("");
      } else {
        toast.error("Failed to approve report. Please try again.");
      }
    } catch (error) {
      console.error("Error approving report:", error);
      toast.error("Error approving report. Please try again.");
    }
  };

  const handleRejectReport = async (reportId) => {
    if (!rejectionReason) {
      toast.error("Please select a rejection reason");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("dean_approval", "REJECTED");
      formData.append("rejection_note", rejectionReason);
      formData.append("progress", "REJECTED");

      const result = await updateReport(reportId, formData);
      if (result.success) {
        toast.success("Report rejected successfully!");
        await fetchDeanReports();
        setShowRejectModal(false);
        setRejectionReason("");
        setSelectedReport(null);
      } else {
        toast.error("Failed to reject report. Please try again.");
      }
    } catch (error) {
      console.error("Error rejecting report:", error);
      toast.error("Error rejecting report. Please try again.");
    }
  };

  const openRejectModal = (report) => {
    setSelectedReport(report);
    setShowRejectModal(true);
  };

  const closeRejectModal = () => {
    setShowRejectModal(false);
    setSelectedReport(null);
    setRejectionReason("");
  };

  const getPriorityClass = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return 'priority-default';
    }
  };

  const getApprovalStatusClass = (status) => {
    switch (status) {
      case 'APPROVED':
        return 'progress-resolved';
      case 'REJECTED':
        return 'progress-disapproved';
      case 'PENDING':
        return 'progress-under-review';
      default:
        return 'progress-pending';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleLogout = async () => {
    await logout();
    toast.success("Log out successful!");
    navigate("/");
  };

  const formatCurrency = (amount) => {
    try {
      return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(amount);
    } catch {
      return "Invalid amount";
    }
  };

  // Show loading state
  if (authLoading || reportLoading) {
    return (
      <div className="loading-container">
        <section className="dots-container">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </section>
      </div>
    );
  }

  return (
    <div className="dean-dashboard">
        <div>
            <TicketModal id={reportId} setOpen={setOpenReport} open={openReport}/>
        </div>
      {/* Rejection Modal */}
      {showRejectModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Reject Report</h3>
              <button onClick={closeRejectModal} className="close-btn">×</button>
            </div>
            <div className="modal-form">
              <div className="form-group">
                <label>Reason for Rejection</label>
                <select
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  required
                >
                  <option value="">Select a reason</option>
                  <option value="Budget constraints">Budget constraints</option>
                  <option value="Not aligned with institutional priorities">Not aligned with institutional priorities</option>
                  <option value="Insufficient information">Insufficient information</option>
                  <option value="Requires further review">Requires further review</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              {rejectionReason === "Other" && (
                <div className="form-group">
                  <label>Custom Reason</label>
                  <input
                    type="text"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Please specify the reason"
                    required
                  />
                </div>
              )}
              <div className="modal-actions">
                <button onClick={closeRejectModal} className="btn-secondary">
                  Cancel
                </button>
                <button 
                  onClick={() => handleRejectReport(selectedReport.id)} 
                  className="btn-danger"
                >
                  Confirm Rejection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="dashboard-main">
        {/* Header - Technician Dashboard Style */}
        <header className="dashboard-header">
          <div className="header-content">
            <div className="welcome-section">
              <h1>Dean Dashboard</h1>
              <p className="welcome-message">
                Welcome, {user?.first_name || 'Dean'}
              </p>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          {/* Pending Approval Reports */}
          <section className="approval-section card">
            <div className="section-header">
              <h2>Reports Pending Approval ({pendingDeanReports.length})</h2>
            </div>
            <div className="reports-list">
              {pendingDeanReports.length > 0 ? (
                pendingDeanReports.map((report) => (
                  <div className="report-item" key={report.id}>
                    <div className="report-info">
                      <div className="report-header">
                        <h4>{report.title}</h4>
                        <div className="status-badges">
                          <span className={`priority-badge ${getPriorityClass(report.priority)}`}>
                            {report.priority || 'Not set'}
                          </span>
                          <span className={`progress-badge ${getApprovalStatusClass(report.hod_approval)}`}>
                            HOD: {report.hod_approval || 'PENDING'}
                          </span>
                        </div>
                      </div>
                      <p className="report-description">
                        {report.description || 'No description provided'}
                      </p>
                      <div className="report-meta">
                        <span className="meta-item">
                          <strong>Department:</strong> {report.department_info?.name || 'N/A'}
                        </span>
                        <span className="meta-item">
                          <strong>Location:</strong> {report.location}
                        </span>
                        <span className="meta-item">
                          <strong>Submitted:</strong> {formatDate(report.submitted_at)}
                        </span>
                        {report.estimated_cost && (
                          <span className="meta-item">
                            <strong>Estimated Cost:</strong> {formatCurrency(report.estimated_cost)}
                          </span>
                        )}
                      </div>
                      {report.rejection_note && (
                        <div className="technician-notes">
                          <strong>Previous Rejection Note:</strong> {report.rejection_note}
                        </div>
                      )}
                    </div>
                    <div className="approval-actions">
                       <button
                        onClick={() => {setReportId(report.id);setOpenReport(true)}}
                        className="view-btn "
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => handleApproveReport(report.id)}
                        className="btn-success btn-sm"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => openRejectModal(report)}
                        className="btn-danger btn-sm"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-data">No reports pending your approval</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}