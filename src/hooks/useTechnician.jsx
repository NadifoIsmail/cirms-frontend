import { useState } from 'react';
import TechnicianService from '../services/technicianServices';

export const useTechnician = () => {
  const [technicians, setTechnicians] = useState([]);
  const [techLoading, setTechLoading] = useState(false);
  const [error, setError] = useState('');
  const [singleTech, setSingleTech] = useState(null);

  // Create technician
  const createTechnician = async (technicianData) => {
    setTechLoading(true);
    setError('');
    console.log("Sending technician data:", technicianData);
   
    const result = await TechnicianService.create(technicianData);
   
    if (result.success) {
      // setTechnicians(prev => [...prev, result.data]);
      console.log(result.data)
      return { success: true, data: result.data };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setTechLoading(false);
  };

  // Fetch all technicians
  const fetchTechnicians = async () => {
    setTechLoading(true);
    setError('');
   
    const result = await TechnicianService.getAll();
   
    if (result.success) {
      setTechnicians(result.data.technicians);
    } else {
      setError(result.error);
    }
    setTechLoading(false);
  };

  // Fetch single technician
  const fetchSingleTechnician = async (id) => {
    setTechLoading(true);
    setError('');
   
    const result = await TechnicianService.get(id);
   
    if (result.success) {
      setSingleTech(result.data);
    } else {
      setError(result.error);
    }
    setTechLoading(false);
  };

  // Update technician
  const updateTechnician = async (technicianId, updatedTechnicianData) => {
    setTechLoading(true);
    setError('');
   
    const result = await TechnicianService.update(technicianId, updatedTechnicianData);
   
    if (result.success) {
      setTechnicians(prev =>
        prev.map(tech =>
          tech.id === technicianId ? result.data : tech
        )
      );
      if (singleTech && singleTech.id === technicianId) {
        setSingleTech(result.data);
      }
      return { success: true, data: result.data };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setTechLoading(false);
  };

  // Delete technician
  const deleteTechnician = async (technicianId) => {
    setTechLoading(true);
    setError('');
   
    const result = await TechnicianService.delete(technicianId);
   
    if (result.success) {
      setTechnicians(prev => prev.filter(technician => technician.id !== technicianId));
      if (singleTech && singleTech.id === technicianId) {
        setSingleTech(null);
      }
      return { success: true, data: result.data };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setTechLoading(false);
  };

  // Clear error
  const clearError = () => setError('');

  return {
    technicians,
    techLoading,
    error,
    singleTech,
    createTechnician,
    fetchTechnicians,
    fetchSingleTechnician,
    updateTechnician,
    deleteTechnician,
    clearError,
  };
};