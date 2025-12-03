import React, { useEffect, useState } from "react";
import "../styles/StudentDashboard.scss";
import ReportForm from "../components/ReportForm";
import TicketSection from "../components/TicketSection";
import TicketModal from "../components/TicketModal";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import UpdateReportModal from "../components/UpdateReportModal";
import { useReports } from "../hooks/useReport";
import { toast } from "react-toastify";

export default function StudentDashboard() {
  const { user, checkAuth, logout, authLoading } = useAuth();
  const [openReport, setOpenReport] = useState(false);
  const [openTicket, setOpenTicket] = useState(false);
  const [ticketId, setTicketId] = useState(null);
  const navigate = useNavigate();
  const { reports, fetchReports, reportLoading } = useReports();

  useEffect(() => {
    const checkUser = async () => {
      await checkAuth();
    };
    checkUser();
  }, [checkAuth]);

  const handleLogoutBtn = async (e) => {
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
    <div className="student-dashboard">
      {/* Modals */}
      <TicketModal
        id={ticketId}
        open={openTicket}
        setOpen={setOpenTicket}
        setEdit={setOpenReport}
        setId={setTicketId}
      />
      
      <UpdateReportModal
        setOpen={setOpenReport}
        open={openReport}
        id={ticketId}
      />

      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo-section">
            <img src="/cirms.png" alt="CIRMS Logo" />
            <h1>Student Dashboard</h1>
          </div>
          <div className="header-actions">
            <div className="welcome-section">
              <span className="welcome-text">
                Welcome, <strong>{user?.first_name || "Student"}</strong>
              </span>
            </div>
            <button className="logout-btn" onClick={handleLogoutBtn}>
              <svg className="logout-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 17L21 12L16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="main-grid">
          {/* Report Form Section */}
          <section className="form-section card">
            <div className="section-header">
              <h2>
                <svg className="section-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Submit New Report
              </h2>
            </div>
            <ReportForm />
          </section>

          {/* My Reports Section */}
          <section className="reports-section card">
            <div className="section-header">
              <h2>
                <svg className="section-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 2h6s1 0 1 1v2s0 1 -1 1H9S8 6 8 5V3s0 -1 1 -1" strokeWidth="2"></path>
                  <path d="M10.4 12.6a2 2 0 0 1 3 3L8 21l-4 1 1 -4Z" strokeWidth="2"></path>
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-5.5" strokeWidth="2"></path>
                  <path d="M4 13.5V6a2 2 0 0 1 2 -2h2" strokeWidth="2"></path>
                </svg>
                My Reports
                {reports && reports.length > 0 && (
                  <span className="count-badge">{reports.length}</span>
                )}
              </h2>
            </div>
            <div className="tickets-container">
              <TicketSection
                setOpen={setOpenTicket}
                setId={setTicketId}
                setEdit={setOpenReport}
                edit={openReport}
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
