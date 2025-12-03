// HODDashboard.jsx
import React, { useEffect, useState } from "react";
import { useReports } from "../hooks/useReport";
import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';
import "../styles/HodDashboard.scss";
import TicketModal from "../components/TicketModal";

export default function HODDashboard() {
  const { reports, fetchReports, reportLoading, updateReport } = useReports();
  const { user, authLoading, logout } = useAuth();
  const navigate = useNavigate();

  const [selectedReport, setSelectedReport] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showCostModal, setShowCostModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [estimatedCost, setEstimatedCost] = useState("");
  const [costDescription, setCostDescription] = useState("");
  const [openReport, setOpenReport] = useState(false);
  const [reportId, setReportId] = useState(null);
  // Fetch reports on component mount
  useEffect(() => {
    fetchHODReports();
  }, []);

  const fetchHODReports = async () => {
    await fetchReports(); // This will use the role-based filtering from useReports
  };

  // Filter reports for HOD - only show those pending HOD approval in their department
  const pendingHODReports = reports.filter(report => 
    report.hod_approval === "PENDING" && report.department === user?.department
  );

  const handleApproveReport = async (reportId) => {
    if (!estimatedCost) {
      toast.error("Please enter estimated cost before approving");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("hod_approval", "APPROVED");
      formData.append("estimated_cost", estimatedCost);
      if (costDescription) {
        formData.append("cost_description", costDescription);
      }

      const result = await updateReport(reportId, formData);
      if (result.success) {
        toast.success("Report approved successfully with estimated cost!");
        await fetchHODReports();
        setShowCostModal(false);
        setEstimatedCost("");
        setCostDescription("");
        setSelectedReport(null);
      } else {
        toast.error("Failed to approve report. Please try again.");
      }
    } catch (error) {
      console.error("Error approving report:", error);
      toast.error("Error approving report. Please try again.");
    }
  };

  const openCostModal = (report) => {
    setSelectedReport(report);
    setEstimatedCost("");
    setCostDescription("");
    setShowCostModal(true);
  };

  const closeCostModal = () => {
    setShowCostModal(false);
    setSelectedReport(null);
    setEstimatedCost("");
    setCostDescription("");
  };

  const handleRejectReport = async (reportId) => {
    if (!rejectionReason) {
      toast.error("Please select a rejection reason");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("hod_approval", "REJECTED");
      formData.append("rejection_note", rejectionReason);
      formData.append("progress", "REJECTED");

      const result = await updateReport(reportId, formData);
      if (result.success) {
        toast.success("Report rejected successfully!");
        await fetchHODReports();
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
    <div className="hod-dashboard">
      <div>
        <TicketModal id={reportId} setOpen={setOpenReport} open={openReport}/>
     </div>
      {/* Cost Estimation Modal */}
      {showCostModal && selectedReport && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Add Estimated Cost</h3>
              <button onClick={closeCostModal} className="close-btn">×</button>
            </div>
            <div className="modal-form">
              <div className="form-group">
                <label>Report Title</label>
                <p className="report-title">{selectedReport.title}</p>
              </div>
              <div className="form-group">
                <label>Estimated Cost (KES) *</label>
                <input
                  type="number"
                  value={estimatedCost}
                  onChange={(e) => setEstimatedCost(e.target.value)}
                  placeholder="Enter estimated cost in KES"
                  required
                  min="0"
                  step="0.01"
                />
                <small className="input-hint">
                  Enter the estimated cost for this repair/maintenance
                </small>
              </div>
              <div className="form-group">
                <label>Cost Breakdown (Optional)</label>
                <textarea
                  value={costDescription}
                  onChange={(e) => setCostDescription(e.target.value)}
                  placeholder="Provide details about the cost breakdown, materials needed, etc."
                  rows="3"
                />
                <small className="input-hint">
                  This will help the Dean understand the cost estimation
                </small>
              </div>
              <div className="modal-actions">
                <button onClick={closeCostModal} className="btn-secondary">
                  Cancel
                </button>
                <button 
                  onClick={() => handleApproveReport(selectedReport.id)} 
                  className="btn-success"
                  disabled={!estimatedCost}
                >
                  Approve with Cost
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
                  <option value="Not department responsibility">Not department responsibility</option>
                  <option value="Issue already resolved">Issue already resolved</option>
                  <option value="Invalid report">Invalid report</option>
                  <option value="Requires further investigation">Requires further investigation</option>
                  <option value="Low priority">Low priority</option>
                  <option value="Duplicate request">Duplicate request</option>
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
              <h1>Head of Department Dashboard</h1>
              <p className="welcome-message">
                Welcome, {user?.first_name || 'HOD'}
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
              <h2>Reports Pending Approval ({pendingHODReports.length})</h2>
            </div>
            <div className="reports-list">
              {pendingHODReports.length > 0 ? (
                pendingHODReports.map((report) => (
                  <div className="report-item" key={report.id}>
                    <div className="report-info">
                      <div className="report-header">
                        <h4>{report.title}</h4>
                        <div className="status-badges">
                          <span className={`priority-badge ${getPriorityClass(report.priority)}`}>
                            {report.priority || 'Not set'}
                          </span>
                          <span className={`progress-badge ${getApprovalStatusClass(report.progress)}`}>
                            {report.progress || 'Under Review'}
                          </span>
                        </div>
                      </div>
                      <p className="report-description">
                        {report.description || 'No description provided'}
                      </p>
                      <div className="report-meta">
                        <span className="meta-item">
                          <strong>Submitted By:</strong> {report.user?.first_name} {report.user?.last_name}
                        </span>
                        <span className="meta-item">
                          <strong>Location:</strong> {report.location}
                        </span>
                        <span className="meta-item">
                          <strong>Submitted:</strong> {formatDate(report.submitted_at)}
                        </span>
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
                        onClick={() => openCostModal(report)}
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