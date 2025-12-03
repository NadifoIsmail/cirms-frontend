// useReport.jsx
import { useState } from 'react';
import ReportService from '../services/reportServices';

export const useReports = () => {
  const [reports, setReports] = useState([]);
  const [unassignedReports, setUnassignedReports] = useState([]);
  const [hodReports, setHodReports] = useState([]);
  const [deanReports, setDeanReports] = useState([]);
  const [reportLoading, setReportLoading] = useState(false);
  const [error, setError] = useState('');
  const [singleReport, setSingleReport] = useState(null);

  // Get all reports (role-based)
  const fetchReports = async () => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.getAll();
   
    if (result.success) {
      setReports(result.data.reports);
    } else {
      setError(result.error);
    }
    setReportLoading(false);
  };

  // Get report by ID
  const fetchReportById = async (reportId) => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.get(reportId);
   
    setReportLoading(false);
   
    if (result.success) {
      setSingleReport(result.data);
      return { success: true };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
  };

  // Create new report
  const createReport = async (reportData) => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.create(reportData);
    
    if (result.success) {
      setReports(prev => [result.data.report, ...prev]);
      return { success: true, data: result.data };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setReportLoading(false);
  };

  // Update report (Admin/Department Admin)
  const updateReport = async (reportId, reportData) => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.update(reportId, reportData);
   
    if (result.success) {
      if (singleReport && singleReport.id === reportId) {
        setSingleReport(result.data.report);
      }
      // Update in all report lists
      setReports(prev => prev.map(report => 
        report.id === reportId ? result.data.report : report
      ));
      setUnassignedReports(prev => prev.filter(report => report.id !== reportId));
      setHodReports(prev => prev.filter(report => report.id !== reportId));
      setDeanReports(prev => prev.filter(report => report.id !== reportId));
      
      setReportLoading(false);
      return { success: true, data: result.data };
    } else {
      setError(result.error);
      setReportLoading(false);
      return { success: false, error: result.error };
    }
  };

  // Delete report
  const deleteReport = async (reportId) => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.delete(reportId);
   
    if (result.success) {
      setReports(prev => prev.filter(report => report.id !== reportId));
      setUnassignedReports(prev => prev.filter(report => report.id !== reportId));
      setHodReports(prev => prev.filter(report => report.id !== reportId));
      setDeanReports(prev => prev.filter(report => report.id !== reportId));
      if (singleReport && singleReport.id === reportId) {
        setSingleReport(null);
      }
      return { success: true };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setReportLoading(false);
  };

  // Get unassigned reports (Admin only)
  const fetchUnassignedReports = async () => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.getUnassignedReports();
   
    if (result.success) {
      setUnassignedReports(result.data.reports);
    } else {
      setError(result.error);
    }
    setReportLoading(false);
  };

  // Get specific unassigned report (Admin only)
  const fetchUnassignedReport = async (id) => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.getUnassignedReport(id);
   
    if (result.success) {
      setSingleReport(result.data);
      return { success: true };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setReportLoading(false);
  };

  // HOD Reports - Get reports pending HOD approval
  const fetchHODReports = async () => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.getHODReports();
   
    if (result.success) {
      setHodReports(result.data.reports);
    } else {
      setError(result.error);
    }
    setReportLoading(false);
  };

  // Get specific HOD report
  const fetchHODReport = async (id) => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.getHODReport(id);
   
    if (result.success) {
      setSingleReport(result.data);
      return { success: true };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setReportLoading(false);
  };

  // Update HOD report approval
  const updateHODReport = async (id, reportData) => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.updateHODReport(id, reportData);
   
    if (result.success) {
      if (singleReport && singleReport.id === id) {
        setSingleReport(result.data.report);
      }
      setHodReports(prev => prev.filter(report => report.id !== id));
      return { success: true, data: result.data };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setReportLoading(false);
  };

  // Dean Reports - Get reports pending Dean approval
  const fetchDeanReports = async () => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.getDeanReports();
   
    if (result.success) {
      setDeanReports(result.data.reports);
    } else {
      setError(result.error);
    }
    setReportLoading(false);
  };

  // Get specific Dean report
  const fetchDeanReport = async (id) => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.getDeanReport(id);
   
    if (result.success) {
      setSingleReport(result.data);
      return { success: true };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setReportLoading(false);
  };

  // Update Dean report approval
  const updateDeanReport = async (id, reportData) => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.updateDeanReport(id, reportData);
   
    if (result.success) {
      if (singleReport && singleReport.id === id) {
        setSingleReport(result.data.report);
      }
      setDeanReports(prev => prev.filter(report => report.id !== id));
      return { success: true, data: result.data };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setReportLoading(false);
  };

  // Get reports by status
  const fetchReportsByStatus = async (status) => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.getReportsByStatus(status);
   
    if (result.success) {
      setReports(result.data.reports);
    } else {
      setError(result.error);
    }
    setReportLoading(false);
  };

  // Get department reports
  const fetchDepartmentReports = async (departmentId) => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.getDepartmentReports(departmentId);
   
    if (result.success) {
      setReports(result.data.reports);
    } else {
      setError(result.error);
    }
    setReportLoading(false);
  };

  // Get technician reports
  const fetchTechnicianReports = async () => {
    setReportLoading(true);
    setError('');
   
    const result = await ReportService.getTechnicianReports();
   
    if (result.success) {
      setReports(result.data.reports);
    } else {
      setError(result.error);
    }
    setReportLoading(false);
  };

  // Clear error
  const clearError = () => setError('');

  // Clear all reports data
  const clearReports = () => {
    setReports([]);
    setUnassignedReports([]);
    setHodReports([]);
    setDeanReports([]);
    setSingleReport(null);
  };

  return {
    // State
    reports,
    unassignedReports,
    hodReports,
    deanReports,
    reportLoading,
    error,
    singleReport,
    
    // General report operations
    fetchReports,
    fetchReportById,
    createReport,
    updateReport,
    deleteReport,
    
    // Unassigned reports
    fetchUnassignedReports,
    fetchUnassignedReport,
    
    // HOD operations
    fetchHODReports,
    fetchHODReport,
    updateHODReport,
    
    // Dean operations
    fetchDeanReports,
    fetchDeanReport,
    updateDeanReport,
    
    // Filtering operations
    fetchReportsByStatus,
    fetchDepartmentReports,
    fetchTechnicianReports,
    
    // Utility functions
    clearError,
    clearReports,
  };
};