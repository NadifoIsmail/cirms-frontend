import React, { useEffect, useState } from "react";
import "../styles/AdminTicketModal.scss";
import { useReports } from "../hooks/useReport";
import { toast } from "react-toastify";

export default function AdminTicketModal({
  open,
  setOpen,
  id,
  setOpenAssignment,
  setUpdateAssignment,
  setTicketId
}) {
  const [imageUrl, setImageUrl] = useState("");
  const { singleReport, fetchReportById, deleteReport} = useReports();

  const handleTicketBtn = (e, assigned, id) => {
    e.stopPropagation();
    e.preventDefault();
    setTicketId(id);
    setOpen(false)
    if (assigned) {
      setUpdateAssignment(true);
    } else {
      setOpenAssignment(true);
    }
  };

  const handleDeleteIcon = async (id, e) => {
    e.stopPropagation();
    const result = await deleteReport(id);
    if (result.success) {
      toast.success("Report deleted successfully!")
      setOpen(false);
      fetchReports();
    }
  };

   // FIXED: Proper date formatting function
  const formatDateForDisplay = (dateString) => {
    if (!dateString) return "-";
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "-";
      
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      console.error('Error formatting date:', error);
      return "-";
    }
  };

  useEffect(() => {
    if (id) {
      fetchReportById(id);
    }
  }, [id]);

  // fixed image url
  useEffect(() => {
    if (singleReport && singleReport.image_url) {
      setImageUrl(singleReport.image_url);
    }
  }, [singleReport]);

  if (!open || !singleReport) return null;

  return (
    <>
      {open && (
        <div className="ticket-modal-overlay">
          <div className="ticket-modal">
            <div
              className="back-btn"
              onClick={() => {
                setOpen(false);
              }}
            >
              <svg
                id="Exit--Streamline-Carbon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                height="26"
                width="30"
              >
                <desc>Exit Streamline Icon: https://streamlinehq.com</desc>
                <defs></defs>
                <title>exit</title>
                <path
                  d="M13 2h1v12h-1Z"
                  fill="#000000"
                  stroke-width="0.5"
                ></path>
                <path
                  d="M5.707 10.293 3.914 8.5 11 8.5l0 -1 -7.086 0 1.793 -1.793L5 5l-3 3 3 3 0.707 -0.707z"
                  fill="#000000"
                  stroke-width="0.5"
                ></path>
                <path
                  id="_Transparent_Rectangle_"
                  d="M0 0h16v16H0Z"
                  fill="none"
                  stroke-width="0.5"
                ></path>
              </svg>
              <span>Back to Dashboard</span>
            </div>
            <div className="content">
              <div className="modal-header">
                <h3>{singleReport.title}</h3>
                <div className="hr"></div>
              </div>
              <div className="ticket-info-section">
                <h4>Report Info</h4>
                <div className="ticket-info">
                  <div className="id-name-section">
                    <div className="id-sec">
                      <span className="id-text">Report id:</span>
                      <span>{singleReport.id}</span>
                    </div>
                    <div className="name-sec">
                      <span className="name-text">Student:</span>
                      <span className="name">{`${singleReport.user.first_name} ${singleReport.user.last_name}`}</span>
                    </div>
                  </div>
              
                  <div className="location-sec">
                    <span className="location-text">Location:</span>
                    <span>{singleReport.location}</span>
                  </div>
                  <div className="priority-sec">
                    <span className="priority-text">Priority:</span>
                    <span
                      className={`priority ${
                        singleReport.priority === "high"
                          ? "high"
                          : singleReport.priority === "medium"
                          ? "medium"
                          : singleReport.priority === "low"
                          ? "low"
                          : ""
                      }`}
                    >
                      {singleReport.priority || "Not set"} 
                    </span>
                  </div>
                  <div className="status-sec">
                    <span className="status-text">Status:</span>
                    <span>{singleReport.progress}</span>
                  </div>
                </div>
              </div>
              <div className="report-section">
                <h4>Student's Report</h4>
                <div className="student-report">
                  <div className="description-sec">
                    <span>Description</span>
                    <div className="description">
                      <p>{singleReport.description}</p>
                    </div>
                  </div>
                  {/* image file */}
                  {singleReport.image_file && (
                    <div className="image-sec">
                      <span>Attachments</span>
                      {imageUrl ? <img src={imageUrl} alt="report" /> : null}
                    </div>
                  )}
                </div>
              </div>
              <div className="assignment-section">
                <h4>Technician Assignment</h4>
                <div className="assignment-details">
                  {singleReport.is_assigned ? (
                    <>
                      <div className="assigned-sec">
                        <span className="assigned-text">Assigned to:</span>
                        <span>
                          {singleReport.technician &&
                            `${singleReport.technician.first_name} ${singleReport.technician.last_name}`}
                        </span>
                      </div>
                      <div className="contact-sec">
                        <span className="contact-text">Contact:</span>
                        <span>
                          {singleReport.technician &&
                            singleReport.technician.contact}
                        </span>
                        <div className="vertical-line"></div>
                        <span>
                          {singleReport.technician &&
                            singleReport.technician.email}
                        </span>
                      </div>
                      <div className="schedule-sec">
                        <span className="schedule-text">Scheduled:</span>
                        <span>
                          {formatDateForDisplay(singleReport.schedule_date)}
                        </span>
                      </div>
                    </>
                  ) : (
                    <span>Not yet assigned</span>
                  )}
                </div>
              </div>
              <div className="notes-section">
                <h4>Technician Feedback</h4>
                <div className="note-sec">
                  {singleReport.is_assigned ? (
                    <span>{singleReport.internal_notes}</span>
                  ) : (
                    <span>No notes</span>
                  )}
                </div>
              </div>
              <div className="btn-section">
                <button className="remove-btn" onClick={(e) => handleDeleteIcon(singleReport.id, e)}>Delete Report</button>
                <button
                  className="update-btn"
                  onClick={(e) => {
                    handleTicketBtn(e, singleReport.is_assigned, singleReport.id);
                  }}
                >
                  {singleReport.is_assigned ? "Update Report" : "Assign Report"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
