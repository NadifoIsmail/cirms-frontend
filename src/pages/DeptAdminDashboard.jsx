import React, { useEffect, useState } from "react";
import "../styles/DeptAdminDashboard.scss";
import { useNavigate } from "react-router-dom";
import AssignmentModal from "../components/AssignmentModal";
import { useReports } from "../hooks/useReport";
import { useAuth } from "../hooks/useAuth";
import { useTechnician } from "../hooks/useTechnician";
import AdminTicketModal from "../components/AdminTicketModal";
import UpdateAssignmentModal from "../components/UpdateAssignmentModal";
import { Link, useLocation } from 'react-router-dom';

export default function DeptAdminDashboard() {
  const [openAssignment, setOpenAssignment] = useState(false);
  const [openTicket, setOpenTicket] = useState(false);
  const [ticketId, setTicketId] = useState(null);
  const [updateAssignment, setUpdateAssignment] = useState(false);
  const [techId, setTechId] = useState(null);
  const { reports, fetchReports, reportLoading, updateReport } = useReports();
  const { checkAuth, user, authLoading , logout } = useAuth();
  const { technicians, fetchTechnicians, techLoading, createTechnician, deleteTechnician } = useTechnician();
  const location = useLocation();
 
  
  const [showTechModal, setShowTechModal] = useState(false);
  const [techForm, setTechForm] = useState({
    name: '',
    email: '',
    contact: '',
    speciality:'',
    password:"tech1234",
    department: user?.department || ''
  });
  

  const reportsNo = reports.length;
  const techniciansNo = technicians.length;

  const navigate = useNavigate();

  // immediate reports
  const calculateDaysUntilToday = (setDateString) => {
    const setDate = new Date(setDateString);
    const today = new Date();
    setDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const oneDayInMillisec = 1000 * 60 * 60 * 24;
    const diffInMillisec = Math.abs(today.getTime() - setDate.getTime());
    const daysDiff = Math.floor(diffInMillisec / oneDayInMillisec);
    return daysDiff;
  };

  const immediateReports = reports.filter((report) => {
    const days = calculateDaysUntilToday(report.submitted_at);
    return days >= 2 && report.priority === "high";
  });
  const immediateReportsNo = immediateReports.length;

  // unassigned reports
  const unassignedReports = reports.filter((report) => {
    return report.is_assigned === false;
  });
  const unassignedReportsNo = unassignedReports.length;

  // Pending approval reports (progress is "Resolved" but is_resolved is false)
  const pendingApprovalReports = reports.filter((report) => {
    return report.progress === "Resolved" && report.is_resolved === false;
  });
  const pendingApprovalNo = pendingApprovalReports.length;

  useEffect(() => {
    fetchReports();
    fetchTechnicians();
  }, []);

  useEffect(() => {
    const checkUser = async () => {
      await checkAuth();
    };
    checkUser();
  }, [checkAuth]);

  const handleCreateTechnician = async (e) => {
    e.preventDefault();
    const result = await createTechnician(techForm);
    if (result.success) {
      setTechForm({ name: '', email: '', contact: '',speciality:'' ,department: user?.department || '' });
      setShowTechModal(false);
      await fetchTechnicians();
    }
  };

  const handleDeleteTechnician = async (technicianId) => {
    const result = await deleteTechnician(technicianId);
    if (result.success) {
      await fetchTechnicians();
    }
  };

  const handleApproveReport = async (reportId) => {
    try {
      const form = new FormData();
      form.append("is_resolved", "true");
      
      const result = await updateReport(reportId, form);
      if (result.success) {
        await fetchReports();
        // You can add a toast notification here if you want
        console.log("Report approved successfully");
      }
    } catch (error) {
      console.error("Error approving report:", error);
    }
  };

  const handleDisapproveReport = async (reportId) => {
    try {
      const form = new FormData();
      form.append("progress", "Unresolved");
      form.append("is_resolved", "false");
      
      const result = await updateReport(reportId, form);
      if (result.success) {
        await fetchReports();
        // You can add a toast notification here if you want
        console.log("Report disapproved successfully");
      }
    } catch (error) {
      console.error("Error disapproving report:", error);
    }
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

  const getProgressClass = (progress) => {
    switch (progress?.toLowerCase()) {
      case 'under review':
        return 'progress-under-review';
      case 'in progress':
        return 'progress-in-progress';
      case 'resolved':
        return 'progress-resolved';
      case 'disapproved':
        return 'progress-disapproved';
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

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  const handleLogoutBtn = async (e) => {
      await logout();
      toast.success("Log out successful!")
      navigate("/");
    };

  // Show loading state
  if (authLoading || reportLoading || techLoading) {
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
    <div className="dept-admin-dashboard">
      {/* Modals */}
      <AssignmentModal open={openAssignment} setOpen={setOpenAssignment} id={ticketId} />
      <AdminTicketModal
        open={openTicket}
        setOpen={setOpenTicket}
        id={ticketId}
        setOpenAssignment={setOpenAssignment}
        setUpdateAssignment={setUpdateAssignment}
        setTicketId={setTicketId}
      />
      <UpdateAssignmentModal open={updateAssignment} setOpen={setUpdateAssignment} id={ticketId} />
    
      <div className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-content">
            <h1>Department Admin Dashboard</h1>
            
            <div className="header-actions">
               <div className='nav-links'>
          <Link 
            to={"/deptadmin/dashboard"} 
            className={`link ${isActiveLink('/deptadmin/dashboard') ? 'active' : ''}`}
          >
           
            <span className="link-text">Dashboard</span>
          </Link>
          
          <Link 
            to={"/admin/tickets"} 
            className={`link ${isActiveLink('/admin/tickets') ? 'active' : ''}`}
          >
            
            <span className="link-text">Reports</span>
          </Link>
        </div>
              <span className="welcome-text">Welcome, {user?.first_name || 'Admin'}</span>
              <button className='logout-btn' onClick={handleLogoutBtn}>
          <svg className="logout-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 17L21 12L16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="logout-text">Logout</span>
        </button>
            </div>
          </div>
        </header>

        <div className="main-grid">
          {/* Left Section - Reports */}
          <div className="left-section">
            {/* Requiring Immediate Attention */}
            <section className="attention-section card">
              <h2>
                Requiring Immediate Attention {immediateReports ? `(${immediateReportsNo})` : "(0)"}
              </h2>
              <div className="reports-list">
                {immediateReports && immediateReportsNo > 0 ? (
                  immediateReports.map((report) => (
                    <div className="report-item" key={report.id}>
                      <div className="report-info">
                        <div className="report-header">
                          <h4>{report.title}</h4>
                          <div className="status-badges">
                            <span className={`priority-badge ${getPriorityClass(report.priority)}`}>
                              {report.priority || 'Not set'}
                            </span>
                            <span className={`progress-badge ${getProgressClass(report.progress)}`}>
                              {report.progress || 'Pending'}
                            </span>
                          </div>
                        </div>
                        <p className="report-description">
                          {report.description || 'No description provided'}
                        </p>
                        <div className="report-meta">
                          <span className="meta-item">
                            <strong>Location:</strong> {report.location}
                          </span>
                          <span className="meta-item">
                            <strong>Submitted:</strong> {formatDate(report.submitted_at)}
                          </span>
                          
                        </div>
                        {report.assigned_to && (
                          <div className="assigned-info">
                            <strong>Assigned to:</strong> {report.assigned_to}
                          </div>
                        )}
                      </div>
                      <button
                        className="btn-secondary"
                        onClick={(e) => {
                          e.preventDefault();
                          setTicketId(report.id);
                          setOpenTicket(true);
                        }}
                      >
                        View Details
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="no-data">No urgent reports</p>
                )}
              </div>
            </section>

            {/* Unassigned Reports */}
            <section className="unassigned-section card">
              <h2>
                Unassigned Reports {unassignedReports ? `(${unassignedReportsNo})` : "(0)"}
              </h2>
              <div className="reports-list">
                {unassignedReports && unassignedReportsNo > 0 ? (
                  unassignedReports.map((report) => (
                    <div className="report-item" key={report.id}>
                      <div className="report-info">
                        <div className="report-header">
                          <h4>{report.title}</h4>
                          <div className="status-badges">
                            <span className={`priority-badge ${getPriorityClass(report.priority)}`}>
                              {report.priority || 'Not set'}
                            </span>
                            <span className={`progress-badge ${getProgressClass(report.progress)}`}>
                              {report.progress || 'Pending'}
                            </span>
                          </div>
                        </div>
                        <p className="report-description">
                          {report.description || 'No description provided'}
                        </p>
                        <div className="report-meta">
                          <span className="meta-item">
                            <strong>Location:</strong> {report.location}
                          </span>
                          <span className="meta-item">
                            <strong>Submitted:</strong> {formatDate(report.submitted_at)}
                          </span>
                          
                        </div>
                      </div>
                      <button
                        className="btn-secondary"
                        onClick={(e) => {
                          e.preventDefault();
                          setTicketId(report.id);
                          setOpenTicket(true);
                        }}
                      >
                        View Details
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="no-data">No unassigned reports</p>
                )}
              </div>
            </section>

            {/* Pending Approval Section */}
            <section className="approval-section card">
              <h2>Pending Confirmation ({pendingApprovalNo})</h2>
              <div className="reports-list">
                {pendingApprovalReports && pendingApprovalNo > 0 ? (
                  pendingApprovalReports.map((report) => (
                    <div className="report-item" key={report.id}>
                      <div className="report-info">
                        <div className="report-header">
                          <h4>{report.title}</h4>
                          <div className="status-badges">
                            <span className={`priority-badge ${getPriorityClass(report.priority)}`}>
                              {report.priority || 'Not set'}
                            </span>
                            <span className="progress-badge progress-pending-approval">
                              Awaiting Approval
                            </span>
                          </div>
                        </div>
                        <p className="report-description">
                          {report.description || 'No description provided'}
                        </p>
                        <div className="report-meta">
                          <span className="meta-item">
                            <strong>Location:</strong> {report.location}
                          </span>
                          <span className="meta-item">
                            <strong>Submitted:</strong> {formatDate(report.submitted_at)}
                          </span>
                          <span className="meta-item">
                            <strong>Technician:</strong> {report.technician ? `${report.technician?.first_name} ${report.technician?.last_name}` : 'Not assigned'}
                          </span>
                        </div>
                        {report.internal_notes && (
                          <div className="technician-notes">
                            <strong>Technician Notes:</strong> {report.internal_notes}
                          </div>
                        )}
                      </div>
                      <div className="approval-actions">
                        <button
                          onClick={() => handleApproveReport(report.id)}
                          className="btn-success btn-sm"
                        >
                          Mark as Resolved
                        </button>
                        <button
                          onClick={() => handleDisapproveReport(report.id)}
                          className="btn-danger btn-sm"
                        >
                          Unresolve
                        </button>
                        <button
                          className="btn-secondary btn-sm"
                          onClick={(e) => {
                            e.preventDefault();
                            setTicketId(report.id);
                            setOpenTicket(true);
                          }}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="no-data">No reports pending approval</p>
                )}
              </div>
            </section>
          </div>

          {/* Right Section - Technician Management */}
          <div className="right-section">
            <section className="technician-section card">
              <div className="section-header">
                <h2>Technician Management</h2>
                
              </div>

              <div className="technicians-list">
                {technicians && techniciansNo > 0 ? (
                  <div className="list-container">
                    {technicians.map((technician) => (
                      <div key={technician.id} className="list-item">
                        <div className="item-info">
                          <strong>{technician.first_name} {technician.last_name}</strong>
                          <span>{technician.email} • {technician.contact}</span>
                          <span className="department-badge">
                            {technician.speciality || 'General'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-data">No technicians added yet</p>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}