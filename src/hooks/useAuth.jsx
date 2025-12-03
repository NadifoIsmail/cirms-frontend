// useAuth.jsx
import { useState, useEffect, createContext, useContext } from "react";
import AuthService from "../services/authServices";

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    if (AuthService.isAuthenticated()) {
      const result = await AuthService.getProfile();
      if (result.success) {
        setUser(result.user);
      } else {
        const response = await AuthService.logout();
        if (response.success) {
          setUser(null);
        }
      }
    }
    setAuthLoading(false);
  };

  const login = async (email, password) => {
    const result = await AuthService.login(email, password);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  };

  const register = async (userData) => {
    const result = await AuthService.register(userData);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  };

  const logout = async () => {
    const result = await AuthService.logout();
    if (result.success) {
      setUser(null);
    }
    return result;
  };

  const changePassword = async (current_password, new_password, confirm_password) => {
    return await AuthService.changePassword(current_password, new_password, confirm_password);
  };

  const deleteAccount = async (password) => {
    const result = await AuthService.deleteAccount(password);
    if (result.success) {
      setUser(null);
    }
    return result;
  };

  // Admin management functions
  const createAdmin = async (adminData) => {
    return await AuthService.createAdmin(adminData);
  };

  const createHODDean = async (userData) => {
    return await AuthService.createHODDean(userData);
  };

  const getAdmins = async () => {
    return await AuthService.getAdmins();
  };

  

  // Get permissions based on current user
  const getPermissions = () => {
    if (!user) return {};
    
    return {
      // Individual roles
      isSuperAdmin: user.role === "SUPER_ADMIN",
      isHOD: user.role === "HOD",
      isDean: user.role === "DEAN",
      isDepartmentAdmin: user.role === "DEPARTMENT_ADMIN",
      isTechnician: user.role === "TECHNICIAN",
      isStudent: user.role === "STUDENT",
      
      // Combined permissions
      isAdmin: ["SUPER_ADMIN", "HOD", "DEAN", "DEPARTMENT_ADMIN"].includes(user.role),
      canManageTechnicians: ["SUPER_ADMIN", "HOD", "DEPARTMENT_ADMIN"].includes(user.role),
      canCreateHODDean: user.role === "SUPER_ADMIN",
      
      // Report-specific permissions
      canViewAllReports: user.role === "SUPER_ADMIN",
      canViewPendingHODReports: user.role === "HOD",
      canViewPendingDeanReports: user.role === "DEAN",
      canViewApprovedReports: user.role === "DEPARTMENT_ADMIN",
      canViewAssignedReports: user.role === "TECHNICIAN",
      canViewOwnReports: user.role === "STUDENT",
      
      // Update permissions for reports
      canUpdateReports: !user.is_super_admin && (
        user.role === "HOD" || 
        user.role === "DEAN" || 
        user.role === "DEPARTMENT_ADMIN" || 
        user.role === "TECHNICIAN"
      ),
    };
  };

  const value = {
    user,
    login,
    register,
    logout,
    changePassword,
    deleteAccount,
    
    // Admin management
    createAdmin,
    createHODDean,
    getAdmins,
    
    
    
    // Authentication state
    isAuthenticated: !!user,
    
    // Permissions (based on current user)
    ...getPermissions(),
    
    authLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};