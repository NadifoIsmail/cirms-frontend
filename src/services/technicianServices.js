import {api} from './api';

class TechnicianService {
  // Create technician
  async create(technicianData) {
    try {
      const response = await api.post('/technician/', technicianData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create technician'
      };
    }
  }

  // Get technicians
  async getAll() {
    try {
      const response = await api.get(`/technician/`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch all technicians'
      };
    }
  }

   // Get technician
  async get(id) {
    try {
      const response = await api.get(`/technician/${id}/`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch technician'
      };
    }
  }

  // Update technician
  async update(technicianId, updatedData) {
    try {
      const response = await api.patch(`/technician/${technicianId}/`, updatedData)
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update technician'
      };
    }
  }

  // Delete technician
  async delete(technicianId) {
    try {
      const response = await api.delete(`/technician/${technicianId}/`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete technician'
      };
    }
  }
  }

export default new TechnicianService();