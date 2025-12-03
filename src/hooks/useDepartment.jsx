import { useState } from 'react';
import DepartmentService from '../services/departmentServices';

export const useDepartment = () => {
  const [departments, setDepartments] = useState([]);
  const [departmentLoading, setDepartmentLoading] = useState(false);
  const [error, setError] = useState('');

  // Get all departments
  const fetchDepartments = async () => {
    setDepartmentLoading(true);
    setError('');
   
    const result = await DepartmentService.getAll();
   
    if (result.success) {
      setDepartments(result.data.departments);
    } else {
      setError(result.error);
    }
    setDepartmentLoading(false);
  };

  // Create department
  const createDepartment = async (departmentData) => {
    setDepartmentLoading(true);
    setError('');
   
    const result = await DepartmentService.create(departmentData);
   
    if (result.success) {
      // setDepartments(prev => [...prev, result.data]);
      return { success: true, data: result.data };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setDepartmentLoading(false);
  };

  // Delete department
  const deleteDepartment = async (departmentId) => {
    setDepartmentLoading(true);
    setError('');
   
    const result = await DepartmentService.delete(departmentId);
   
    if (result.success) {
      setDepartments(prev => prev.filter(dept => dept.id !== departmentId));
      return { success: true, data: result.data };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
    setDepartmentLoading(false);
  };

  // Clear error
  const clearError = () => setError('');

  return {
    departments,
    departmentLoading,
    error,
    fetchDepartments,
    createDepartment,
    deleteDepartment,
    clearError,
  };
};