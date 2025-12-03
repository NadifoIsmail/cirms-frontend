import React, { useState } from "react";
import "../styles/ReportDetailsModal.scss";

const ReportDetailsModal = ({ 
  selectedReport, 
  onClose, 
  getPriorityBadgeClass, 
  getStatusBadgeClass,
  onUpdateProgress 
}) => {
  const [feedbackText, setFeedbackText] = useState(selectedReport?.internal_notes || "");
  const [selectedProgress, setSelectedProgress] = useState(selectedReport?.progress || "");
  const [isUpdating, setIsUpdating] = useState(false);

  if (!selectedReport) return null;

  const handleUpdateProgress = async () => {
    if (!selectedProgress) {
      alert("Please select a status");
      return;
    }

    setIsUpdating(true);
    try {
      await onUpdateProgress(selectedReport.id, selectedProgress, feedbackText);
      onClose(); // Close modal after successful update
    } catch (error) {
      console.error("Error updating progress:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal report-modal">
        <div className="modal-header">
          <h3>Report Details</h3>
          <button onClick={onClose} className="close-btn">
            ×
          </button>
        </div>

        <div className="modal-content">
          <div className="report-detail-section">
            <h4>Basic Information</h4>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Title:</label>
                <span>{selectedReport.title}</span>
              </div>
              <div className="detail-item">
                <label>Priority:</label>
                <span
                  className={`span-text priority-badge ${getPriorityBadgeClass(
                    selectedReport.priority
                  )}`}
                >
                  {selectedReport.priority}
                </span>
              </div>
              <div className="detail-item">
                <label>Status:</label>
                <span
                  className={`span-text status-badge ${getStatusBadgeClass(
                    selectedReport.progress
                  )}`}
                >
                  {selectedReport.progress}
                </span>
              </div>
              <div className="detail-item">
                <label>Location:</label>
                <span>{selectedReport.location}</span>
              </div>
              <div className="detail-item">
                <label>Submitted:</label>
                <span>
                  {new Date(
                    selectedReport.submitted_at
                  ).toLocaleDateString()}
                </span>
              </div>
              {selectedReport.category && (
                <div className="detail-item">
                  <label>Category:</label>
                  <span>{selectedReport.category}</span>
                </div>
              )}
              {selectedReport.department && (
                <div className="detail-item">
                  <label>Department:</label>
                  <span>{selectedReport.department}</span>
                </div>
              )}
            </div>
          </div>

          <div className="report-detail-section">
            <h4>Description</h4>
            <div className="description-box">
              {selectedReport.description}
            </div>
          </div>

          {/* Progress Update Section - Show for all reports except "Under review" */}
          {selectedReport.progress !== "Under review" && (
            <div className="report-detail-section">
              <h4>Update Progress</h4>
              <div className="progress-update-section">
                <div className="form-group">
                  <label htmlFor="progress-select">Update Status</label>
                  <select
                    id="progress-select"
                    value={selectedProgress}
                    onChange={(e) => setSelectedProgress(e.target.value)}
                    className="progress-select"
                  >
                    <option value="">Select new status</option>
                    <option value="In progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="feedback">Add Feedback/Notes</label>
                  <textarea
                    id="feedback"
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="Add your progress update, findings, or notes here..."
                    rows="4"
                    className="feedback-textarea"
                  />
                </div>
                
                <button
                  onClick={handleUpdateProgress}
                  disabled={!selectedProgress || isUpdating}
                  className="update-progress-btn"
                >
                  {isUpdating ? "Updating..." : "Update Progress"}
                </button>
              </div>
            </div>
          )}

          {selectedReport.internal_notes && (
            <div className="report-detail-section">
              <h4>Internal Notes</h4>
              <div className="notes-box">
                {selectedReport.internal_notes}
              </div>
            </div>
          )}

          {selectedReport.schedule_date && (
            <div className="report-detail-section">
              <h4>Scheduled Date</h4>
              <div className="schedule-date">
                {new Date(
                  selectedReport.schedule_date
                ).toLocaleDateString()}
              </div>
            </div>
          )}

          {selectedReport.image_url && (
            <div className="report-detail-section">
              <h4>Attached Image</h4>
              <div className="image-preview">
                <img
                  src={selectedReport.image_url}
                  alt="Report attachment"
                  className="report-image"
                />
              </div>
            </div>
          )}
        </div>

        <div className="modal-actions">
          <button onClick={onClose} className="btn-secondary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportDetailsModal;