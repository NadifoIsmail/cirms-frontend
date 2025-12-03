import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import "./App.css";
import LandingPage from "./pages/LandingPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import DeptAdminDashboard from "./pages/DeptAdminDashboard";
import TicketManagement from "./pages/TicketManagement";
import { AuthProvider } from "./hooks/useAuth";
import { ToastContainer } from "react-toastify";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import TechnicianDashboard from "./pages/TechnicianDashboard";
import HodDashboard from "./pages/HodDashboard";
import DeanDashboard from "./pages/DeanDashboard";

function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<LandingPage />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/student/dashboard" element={<StudentDashboard />} />
              <Route path="/technician/dashboard" element={<TechnicianDashboard />} />
              <Route path="/deptadmin/dashboard" element={<DeptAdminDashboard />} />
              <Route path="/hod/dashboard" element={<HodDashboard />} />
              <Route path="/dean/dashboard" element={<DeanDashboard />} />
              <Route path="/superadmin/dashboard" element={<SuperAdminDashboard/>} />
              <Route path="/admin/tickets" element={<TicketManagement />} />
            </Route>
          </Routes>
          <ToastContainer/>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
