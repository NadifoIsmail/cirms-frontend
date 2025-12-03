// authServices.js
import { api } from "./api";

const API_BASE = "http://localhost:8000/api";

class AuthService {
  // Store tokens
  setTokens(tokens) {
    localStorage.setItem("access_token", tokens.access);
    localStorage.setItem("refresh_token", tokens.refresh);
  }

  getAccessToken() {
    return localStorage.getItem("access_token");
  }

  getRefreshToken() {
    return localStorage.getItem("refresh_token");
  }

  // Login user
  async login(email, password) {
    try {
      const response = await api.post("/auth/login/", { email, password });
      const { tokens, user } = response.data;

      this.setTokens(tokens);
      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Login failed",
      };
    }
  }

  // Register user
  async register(userData) {
    try {
      const response = await api.post("/auth/register/", userData);
      const { tokens, user } = response.data;

      this.setTokens(tokens);
      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Registration failed",
      };
    }
  }

  // Get user profile
  async getProfile() {
    try {
      const response = await api.get("/user/profile/");
      return { success: true, user: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Failed to get profile",
      };
    }
  }

  // Change password
  async changePassword(current_password, new_password, confirm_password) {
    try {
      const response = await api.patch("/user/change-password/", {
        current_password,
        new_password,
        confirm_password,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Failed to change password",
      };
    }
  }

  // Refresh token manually
  async refreshToken() {
    try {
      const refreshToken = this.getRefreshToken();
      if (!refreshToken) {
        throw new Error("No refresh token");
      }

      const response = await axios.post(`${API_BASE}/auth/token/refresh/`, {
        refresh: refreshToken,
      });

      const { access } = response.data;
      localStorage.setItem("access_token", access);
      return { success: true, access };
    } catch (error) {
      this.logout();
      return {
        success: false,
        error: "Token refresh failed",
      };
    }
  }

  // Logout
  async logout() {
    try {
      const refreshToken = this.getRefreshToken();
      if (refreshToken) {
        await api.post("/auth/logout/", { refresh: refreshToken });
      }
      
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      delete api.defaults.headers.Authorization;
      return {
        success: true,
      };
    } catch (error) {
      // Even if logout API fails, clear local storage
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      delete api.defaults.headers.Authorization;
      return {
        success: false,
        error: error.response?.data?.error || "Logout failed",
      };
    }
  }

  // Delete account
  async deleteAccount(password) {
    try {
      await api.post("/user/delete-account/", { password });
      
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      delete api.defaults.headers.Authorization;
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Failed to delete account",
      };
    }
  }

  // Admin management (Super Admin only)
  async createAdmin(adminData) {
    try {
      const response = await api.post("/admin/create/", adminData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Failed to create admin",
      };
    }
  }

  // Create HOD or Dean (Super Admin only)
  async createHODDean(userData) {
    try {
      const response = await api.post("/admin/hod-dean/create/", userData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Failed to create user",
      };
    }
  }

  async getAdmins() {
    try {
      const response = await api.get("/admin/list/");
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Failed to fetch admins",
      };
    }
  }

  // Technician management
  async createTechnician(technicianData) {
    try {
      const response = await api.post("/technician/", technicianData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Failed to create technician",
      };
    }
  }

  async getTechnicians() {
    try {
      const response = await api.get("/technician/");
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Failed to fetch technicians",
      };
    }
  }

  async getTechnician(id) {
    try {
      const response = await api.get(`/technician/${id}/`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Failed to fetch technician",
      };
    }
  }

  async updateTechnician(id, technicianData) {
    try {
      const response = await api.patch(`/technician/${id}/`, technicianData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Failed to update technician",
      };
    }
  }

  async deleteTechnician(id) {
    try {
      await api.delete(`/technician/${id}/`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Failed to delete technician",
      };
    }
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.getAccessToken();
  }

  // Get user role from token
  getUserRole() {
    const token = this.getAccessToken();
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.role;
    } catch (error) {
      return null;
    }
  }

  // Role checking methods
  isSuperAdmin() {
    const role = this.getUserRole();
    return role === "SUPER_ADMIN";
  }

  isHOD() {
    const role = this.getUserRole();
    return role === "HOD";
  }

  isDean() {
    const role = this.getUserRole();
    return role === "DEAN";
  }

  isDepartmentAdmin() {
    const role = this.getUserRole();
    return role === "DEPARTMENT_ADMIN";
  }

  isTechnician() {
    const role = this.getUserRole();
    return role === "TECHNICIAN";
  }

  isStudent() {
    const role = this.getUserRole();
    return role === "STUDENT";
  }

  // Check if user is any type of admin
  isAdmin() {
    const role = this.getUserRole();
    return [
      "SUPER_ADMIN",
      "HOD", 
      "DEAN",
      "DEPARTMENT_ADMIN"
    ].includes(role);
  }

  // Check if user can manage technicians
  canManageTechnicians() {
    const role = this.getUserRole();
    return [
      "SUPER_ADMIN",
      "HOD",
      "DEPARTMENT_ADMIN"
    ].includes(role);
  }

  // Check if user can create HOD/Dean
  canCreateHODDean() {
    return this.isSuperAdmin();
  }

  // Get user permissions object
  getUserPermissions() {
    return {
      isSuperAdmin: this.isSuperAdmin(),
      isHOD: this.isHOD(),
      isDean: this.isDean(),
      isDepartmentAdmin: this.isDepartmentAdmin(),
      isTechnician: this.isTechnician(),
      isStudent: this.isStudent(),
      isAdmin: this.isAdmin(),
      canManageTechnicians: this.canManageTechnicians(),
      canCreateHODDean: this.canCreateHODDean(),
    };
  }
}

export default new AuthService();