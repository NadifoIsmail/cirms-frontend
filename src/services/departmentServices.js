import { api } from './api';

class DepartmentService {
  // Get all departments (Super Admin only)
  async getAll() {
    try {
      const response = await api.get('/departments/');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch departments'
      };
    }
  }

  // Create department (Super Admin only)
  async create(departmentData) {
    try {
      const response = await api.post('/departments/create/', departmentData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create department'
      };
    }
  }

  // Delete department (Super Admin only)
  async delete(departmentId) {
    try {
      const response = await api.delete(`/departments/${departmentId}/`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete department'
      };
    }
  }
}

export default new DepartmentService();