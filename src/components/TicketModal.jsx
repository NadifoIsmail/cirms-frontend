// TicketModal.jsx
import { useEffect, React, useState } from "react";
import "../styles/TicketModal.scss";
import { useReports } from "../hooks/useReport";

export default function TicketModal({ id, open, setOpen, setEdit, setId }) {
  const [imageUrl, setImageUrl] = useState("");
  const { singleReport, fetchReportById } = useReports();

  useEffect(() => {
    if (open) {
      setImageUrl("");
      fetchReportById(id);
    }
  }, [open, id]);

  useEffect(() => {
    if (singleReport) {
      setImageUrl(singleReport.image_url || "");
    }
  }, [singleReport]);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'resolved':
        return 'status-badge resolved';
      case 'in progress':
        return 'status-badge in-progress';
      case 'under review':
        return 'status-badge under-review';
      case 'rejected':
        return 'status-badge rejected';
      default:
        return 'status-badge pending';
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'priority-badge high';
      case 'medium':
        return 'priority-badge medium';
      case 'low':
        return 'priority-badge low';
      default:
        return 'priority-badge default';
    }
  };

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal compact-modal">
        <div className="modal-header">
          <h2>Ticket Details</h2>
          <button
            className="close-btn"
            onClick={() => setOpen(false)}
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="modal-content">
          {/* Header Section */}
          <div className="ticket-header">
            <div className="ticket-title-section">
              <h1 className="ticket-title">{singleReport?.title || 'No Title'}</h1>
              <div className="ticket-meta">
                <span className="ticket-id">#{singleReport?.id || 'N/A'}</span>
                <span className="submission-date">
                  Submitted {formatDate(singleReport?.submitted_at)}
                </span>
              </div>
            </div>
          </div>

          {/* Ticket Details Card */}
          <div className="ticket-details-card">
            <div className="details-row">
              <div className="detail-item">
                <span className="detail-label">Status</span>
                <span className={getStatusClass(singleReport?.progress)}>
                  {singleReport?.progress || 'Pending'}
                </span>
              </div>
              {singleReport?.rejection_note && (
                <div className="detail-item">
                  <span className="detail-label">Rejection Note</span>
                  <span className="detail-value rejection-note">
                    {singleReport?.rejection_note}
                  </span>
                </div>
              )}
            </div>

            <div className="details-row">
              <div className="detail-item">
                <span className="detail-label">Submitted By</span>
                <span className="detail-value">
                  {singleReport?.user?.first_name || 'Unknown'} {singleReport?.user?.last_name || ''}
                </span>
              </div>
              
              <div className="detail-item">
                <span className="detail-label">Location</span>
                <span className="detail-value">
                  {singleReport?.location || 'Not specified'}
                </span>
              </div>
              
              <div className="detail-item">
                <span className="detail-label">Last Updated</span>
                <span className="detail-value">
                  {formatDate(singleReport?.updated_at)}
                </span>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="description-section">
            <h3 className="section-title">Description</h3>
            <div className="description-card">
              <p className="description-text">{singleReport?.description || 'No description provided.'}</p>
            </div>
          </div>

          {/* Photo Section */}
          <div className="photo-section">
            <h3 className="section-title">Attached Photo</h3>
            {imageUrl ? (
              <div className="photo-card">
                <div className="photo-container">
                  <img src={imageUrl} alt="Report attachment" className="attached-photo" />
                  <div className="photo-overlay">
                    <button 
                      className="view-photo-btn"
                      onClick={() => window.open(imageUrl, '_blank')}
                    >
                      View Full Size
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="no-photo-card">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 3H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 17C14.2091 17 16 15.2091 16 13C16 10.7909 14.2091 9 12 9C9.79086 9 8 10.7909 8 13C8 15.2091 9.79086 17 12 17Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>No photos attached</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="modal-actions">
            <button 
              className="btn btn-secondary"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
            {/* <button 
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                setId(singleReport?.id);
                setEdit(true);
              }}
            >
              Edit Ticket
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
}