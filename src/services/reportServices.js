// reportServices.js
import { api } from './api';

class ReportService {
  // Get all reports (different data based on role)
  async getAll() {
    try {
      const response = await api.get('/report/');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch reports'
      };
    }
  }

  // Get report by ID
  async get(reportId) {
    try {
      const response = await api.get(`/report/${reportId}/`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch report'
      };
    }
  }

  // Create new report (Student only)
  async create(reportData) {
    try {
      const response = await api.post('/report/student/', reportData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create report'
      };
    }
  }

  // Update report (Admin only)
  async update(reportId, reportData) {
    try {
      const response = await api.patch(`/report/admin/${reportId}/`, reportData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return { success: true, data: response.data };
    } catch (error) {
      console.error("Update error:", error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update report'
      };
    }
  }

  // Delete report (Admin only)
  async delete(reportId) {
    try {
      await api.delete(`/report/admin/${reportId}/`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete report'
      };
    }
  }

  // Get unassigned reports (Admin only)
  async getUnassignedReports() {
    try {
      const response = await api.get('/report/admin/unassigned-reports/');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch unassigned reports'
      };
    }
  }

  // Get specific unassigned report (Admin only)
  async getUnassignedReport(id) {
    try {
      const response = await api.get(`/report/admin/unassigned-reports/${id}/`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch unassigned report'
      };
    }
  }

  // HOD Reports - Get reports pending HOD approval
  async getHODReports() {
    try {
      const response = await api.get('/report/hod/');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch HOD reports'
      };
    }
  }

  // Get specific HOD report
  async getHODReport(id) {
    try {
      const response = await api.get(`/report/hod/${id}/`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch HOD report'
      };
    }
  }

  // Update HOD report approval
  async updateHODReport(id, reportData) {
    try {
      const response = await api.patch(`/report/hod/${id}/`, reportData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update HOD report'
      };
    }
  }

  // Dean Reports - Get reports pending Dean approval
  async getDeanReports() {
    try {
      const response = await api.get('/report/dean/');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch Dean reports'
      };
    }
  }

  // Get specific Dean report
  async getDeanReport(id) {
    try {
      const response = await api.get(`/report/dean/${id}/`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch Dean report'
      };
    }
  }

  // Update Dean report approval
  async updateDeanReport(id, reportData) {
    try {
      const response = await api.patch(`/report/dean/${id}/`, reportData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update Dean report'
      };
    }
  }

  // Get reports by approval status (for filtering)
  async getReportsByStatus(status) {
    try {
      const response = await api.get('/report/', {
        params: { status }
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch reports by status'
      };
    }
  }

  // Get reports by department (for Department Admin)
  async getDepartmentReports(departmentId) {
    try {
      const response = await api.get('/report/', {
        params: { department: departmentId }
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch department reports'
      };
    }
  }

  // Get technician assigned reports
  async getTechnicianReports() {
    try {
      const response = await api.get('/report/');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch technician reports'
      };
    }
  }
}

export default new ReportService();