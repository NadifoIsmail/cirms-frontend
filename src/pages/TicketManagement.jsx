import React, { useEffect } from "react";
import { useState } from "react";
import "../styles/TicketManagement.scss";
import UpdateAssignmentModal from "../components/UpdateAssignmentModal";
import AssignmentModal from "../components/AssignmentModal";
import AdminTicketModal from "../components/AdminTicketModal";
import { useReports } from "../hooks/useReport";
import ReportSortDropdown from "../components/ReportSortDropdown";
import usePagination from "../hooks/usePagination";
import Pagination from "../components/Pagination";
import { toast } from "react-toastify";
import { useAuth } from "../hooks/useAuth";
import { Link, useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function TicketManagement() {
  const [openAssignment, setOpenAssignment] = useState(false);
  const [updateAssignment, setUpdateAssignment] = useState(false);
  const [openTicket, setOpenTicket] = useState(false);
  const [ticketId, setTicketId] = useState(null);
  const {reports, fetchReports, deleteReport , reportLoading} = useReports();
  const { user, checkAuth , authLoading , logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [reportSortBy, setReportSortBy] = useState('priority');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
      const checkUser = async () => {
        await checkAuth();
      };
      checkUser();
    }, [checkAuth]);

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
  
  const handleTicketBtn = (e, assigned, id) => {
    e.stopPropagation();
    e.preventDefault();
    setTicketId(id);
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
      fetchReports();
    }
  };

  // Filter reports based on search term
  const filteredReports = reports.filter(
    (report) =>
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.priority.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.progress.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const {
    currentPage,
    currentData,
    totalPages,
    goToPage,
    nextPage,
    prevPage,
    startIndex,
    endIndex,
    totalItems,
  } = usePagination(filteredReports, 4); // 4 items per page

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // const currentDataNo = currentData?.length;

  // Priority order mapping
  const priorityOrder = { high: 1, medium: 2, low: 3 };

  // Sort reports function
  const sortReports = (reportsArray, criteria) => {
    const sorted = [...reportsArray];
    
    switch(criteria) {
      case 'priority':
        return sorted.sort((a, b) => {
          if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
            return priorityOrder[a.priority] - priorityOrder[b.priority];
          }
          return b.age - a.age; // Secondary sort by age (desc)
        });
        
      case 'age-desc':
        return sorted.sort((a, b) => calculateDaysUntilToday(b.submitted_at) - calculateDaysUntilToday(a.submitted_at));
        
      case 'age-asc':
        return sorted.sort((a, b) => calculateDaysUntilToday(a.submitted_at) - calculateDaysUntilToday(b.submitted_at));
        
      case 'title-asc':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
        
      case 'title-desc':
        return sorted.sort((a, b) => b.title.localeCompare(a.title));
        
      default:
        return sorted;
    }
  };
  
  // Handle report sort change
  const handleReportSortChange = (criteria) => {
    setReportSortBy(criteria);
  };

  const sortedReports = sortReports(currentData, reportSortBy)
  const sortedReportsNo = sortedReports.length

  // useEffect(() => {
  //   fetchReports();
  // }, []);
  
  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  const handleLogoutBtn = async (e) => {
      await logout();
      toast.success("Log out successful!")
      navigate("/");
    };

  useEffect(() => {
  fetchReports();
}, [openAssignment, updateAssignment, openTicket]);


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
    <div className="ticket-management">
      <div>
        <AssignmentModal
          open={openAssignment}
          setOpen={setOpenAssignment}
          id={ticketId}
        />
      </div>
      <div>
        <UpdateAssignmentModal
          open={updateAssignment}
          setOpen={setUpdateAssignment}
          id={ticketId}
        />
      </div>
      <div>
        <AdminTicketModal
          open={openTicket}
          setOpen={setOpenTicket}
          id={ticketId}
          setOpenAssignment={setOpenAssignment}
          setUpdateAssignment={setUpdateAssignment}
          setTicketId={setTicketId}
        />
      </div>
      <div className="main-content">
        <header className="dashboard-header">
          <div className="header-content">
            <h1>Report Management</h1>
            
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
        <div className="search-sort">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for report..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          <div>
            <ReportSortDropdown 
            sortBy={reportSortBy}
            onSortChange={handleReportSortChange}
          />
          </div>
        </div>

        <div className="content">
          <div className="table-section">
            <table>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Title</th>
                  <th>Location</th>
                  <th>Priority</th>
                  <th>Age</th>
                  <th>Status</th>
                  <th>Assigned</th>
                  <th></th>
                </tr>
              </thead>
              {sortedReports && sortedReportsNo > 0 ? (
                sortedReports.map((report, index) => (
                  <tr
                    key={report.id}
                    // onClick={(e) => {
                    //   e.preventDefault();
                    //   setTicketId(report.id);
                    //   setOpenTicket(true);
                    // }}
                  >
                    <td>{(startIndex || 0)+ index }</td>
                    <td>{report.title}</td>
                    <td>{report.location}</td>
                    <td
                      className={
                        report.priority === "high"
                          ? "high"
                          : report.priority === "medium"
                          ? "medium"
                          : report.priority === "low"
                          ? "low"
                          : ""
                      }
                    >
                      {report.priority}
                    </td>
                    <td>
                      {calculateDaysUntilToday(report.submitted_at) >= 1 ? calculateDaysUntilToday(report.submitted_at) === 1?`${calculateDaysUntilToday(report.submitted_at)} day` :`${calculateDaysUntilToday(report.submitted_at)} days`: "Less than a day"} 
                    </td>
                    <td>{report.progress}</td>
                    <td>
                      {report.technician
                        ? `${report.technician.first_name} ${report.technician.last_name}`
                        : "-"}
                    </td>

                    <td className="btn-column">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          setTicketId(report.id);
                          setOpenTicket(true);
                        }}
                      >
                        View
                      </button>
                      <button
                        onClick={(e) => {
                          handleTicketBtn(e, report.is_assigned, report.id);
                        }}
                      >
                        {report.is_assigned ? "Update" : "Assign"}
                      </button>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 16"
                        id="Trash-Can--Streamline-Font-Awesome"
                        height="16"
                        width="16"
                        onClick={(e) => handleDeleteIcon(report.id, e)}
                      >
                        <desc>
                          Trash Can Streamline Icon: https://streamlinehq.com
                        </desc>
                        <path
                          d="M5.2805 0.7020642857142857C5.445875 0.36824999999999997 5.785814285714285 0.16 6.156375 0.16h3.6872499999999997c0.3705642857142857 0 0.7104999999999999 0.20825 0.875875 0.5420642857142857L10.94 1.14h2.9399999999999995c0.5420607142857142 0 0.98 0.4379392857142857 0.98 0.98S14.422060714285713 3.0999999999999996 13.879999999999999 3.0999999999999996H2.1199999999999997c-0.5420642857142857 0 -0.98 -0.43793571428571426 -0.98 -0.98s0.43793571428571426 -0.98 0.98 -0.98h2.9399999999999995l0.2205 -0.43793571428571426ZM2.1199999999999997 4.079999999999999h11.759999999999998v9.799999999999999c0 1.0810607142857143 -0.8789392857142856 1.96 -1.96 1.96H4.079999999999999c-1.0810642857142856 0 -1.96 -0.8789392857142856 -1.96 -1.96v-9.799999999999999Zm2.9399999999999995 1.96c-0.2695 0 -0.49 0.2205 -0.49 0.49v6.86c0 0.2695 0.2205 0.49 0.49 0.49s0.49 -0.2205 0.49 -0.49V6.529999999999999c0 -0.2695 -0.2205 -0.49 -0.49 -0.49Zm2.9399999999999995 0c-0.2695 0 -0.49 0.2205 -0.49 0.49v6.86c0 0.2695 0.2205 0.49 0.49 0.49s0.49 -0.2205 0.49 -0.49V6.529999999999999c0 -0.2695 -0.2205 -0.49 -0.49 -0.49Zm2.9399999999999995 0c-0.2695 0 -0.49 0.2205 -0.49 0.49v6.86c0 0.2695 0.2205 0.49 0.49 0.49s0.49 -0.2205 0.49 -0.49V6.529999999999999c0 -0.2695 -0.2205 -0.49 -0.49 -0.49Z"
                          fill="#000000"
                          stroke-width="0.0357"
                        ></path>
                      </svg>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td>No tickets available</td>
                </tr>
              )}
            </table>
            <div>
              <Pagination
                prevPage={prevPage}
                currentPage={currentPage}
                totalPages={totalPages}
                goToPage={goToPage}
                nextPage={nextPage}
                startIndex={startIndex}
                endIndex={endIndex}
                totalItems={totalItems}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
