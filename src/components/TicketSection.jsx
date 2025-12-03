// TicketSection.jsx
import React, { useEffect } from "react";
import "../styles/TicketSection.scss";
import { useReports } from "../hooks/useReport";

export default function TicketSection({ setOpen, setId, setEdit, edit }) {
  const { reports, fetchReports } = useReports();

  useEffect(() => {
    fetchReports();
  }, [reports]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

 

  const getProgressClass = (progress) => {
    switch (progress?.toLowerCase()) {
      case 'under review':
        return 'progress-under-review';
      case 'in progress':
        return 'progress-in-progress';
      case 'resolved':
        return 'progress-resolved';
      case 'rejected':
        return 'progress-rejected';
      default:
        return 'progress-pending';
    }
  };

  return (
    <div className="tickets-section">
      {reports && reports.length > 0 ? (
        <div className="reports-list">
          {reports.map((ticket) => (
            <div
              key={ticket.id}
              className="report-item"
              onClick={(e) => {
                e.preventDefault();
                setOpen(true);
                setId(ticket.id);
              }}
            >
              <div className="report-info">
                <div className="report-header">
                  <h4>{ticket.title}</h4>
                  <div className="status-badges">
                    <span className={`progress-badge ${getProgressClass(ticket.progress)}`}>
                      {ticket.progress || 'Pending'}
                    </span>
                  </div>
                </div>
                <p className="report-description">
                  {ticket.description || 'No description provided'}
                </p>
                <div className="report-meta">
                  <span className="meta-item">
                    <strong>Location:</strong> {ticket.location}
                  </span>
                  <span className="meta-item">
                    <strong>Submitted:</strong> {formatDate(ticket.submitted_at)}
                  </span>
                  <span className="meta-item">
                    <strong>Category:</strong> {ticket.category || 'General'}
                  </span>
                </div>
                {ticket.assigned_to && (
                  <div className="assigned-info">
                    <strong>Assigned to:</strong> {ticket.assigned_to}
                  </div>
                )}
              </div>
              <button
                className="view-btn btn-secondary"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(true);
                  setId(ticket.id);
                }}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-reports">
          <svg className="no-data-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p>No reports submitted yet</p>
          <span>Create your first report using the form on the left</span>
        </div>
      )}
    </div>
  );
}