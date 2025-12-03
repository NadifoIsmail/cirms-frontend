// SuperAdminDashboard.jsx
import React, { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useDepartment } from "../hooks/useDepartment";
import "../styles/SuperAdminDashboard.scss";
import { useTechnician } from "../hooks/useTechnician";

const SuperAdminDashboard = () => {
  const { 
    user, 
    logout, 
    createHODDean, 
    createAdmin, 
    getAdmins, 
   
  } = useAuth();
  
  const { departments, fetchDepartments, createDepartment, deleteDepartment } =
    useDepartment();
  const{ createTechnician, fetchTechnicians , technicians } = useTechnician();

  const [departmentName, setDepartmentName] = useState("");
  const [admins, setAdmins] = useState([]);
  const [showHODDeanModal, setShowHODDeanModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showTechnicianModal, setShowTechnicianModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // HOD/Dean form state
  const [hodDeanForm, setHodDeanForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "default123",
    department: "",
    role: "HOD"
  });

  // Department Admin form state
  const [adminForm, setAdminForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "admin123",
    department: "",
    role: "DEPARTMENT_ADMIN"
  });

  // Technician form state
  const [technicianForm, setTechnicianForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    contact: "",
    speciality: "",
    password: "tech1234",
    department: null,
    role: "TECHNICIAN"
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    await fetchDepartments();
    await loadAdmins();
    await fetchTechnicians();
    setLoading(false);
  };

  const loadAdmins = async () => {
    const result = await getAdmins();
    if (result.success) {
      setAdmins(result.data);
    }
  };

  

  const handleCreateDepartment = async (e) => {
    e.preventDefault();
    if (!departmentName.trim()) return;

    const result = await createDepartment({ name: departmentName });
    if (result.success) {
      setDepartmentName("");
      await fetchDepartments();
    }
  };

  const handleCreateHODDean = async (e) => {
    e.preventDefault();
    const result = await createHODDean(hodDeanForm);
    if (result.success) {
      setHodDeanForm({
        first_name: "",
        last_name: "",
        email: "",
        password: "default123",
        department: "",
        role: "HOD"
      });
      setShowHODDeanModal(false);
      await loadAdmins();
    }
  };

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    const result = await createAdmin(adminForm);
    if (result.success) {
      setAdminForm({
        first_name: "",
        last_name: "",
        email: "",
        password: "admin123",
        department: "",
        role: "DEPARTMENT_ADMIN"
      });
      setShowAdminModal(false);
      await loadAdmins();
    }
  };

  const handleCreateTechnician = async (e) => {
    e.preventDefault();
    const result = await createTechnician(technicianForm);
    if (result.success) {
      setTechnicianForm({
        first_name: "",
        last_name: "",
        email: "",
        contact: "",
        speciality: "",
        password: "tech1234",
        department: null,
        
      });
      setShowTechnicianModal(false);
      await fetchTechnicians(); 
    }
  };

  const filterUsersByRole = (role) => {
    return admins.filter(admin => admin.role === role);
  };

  return (
    <div className="super-admin-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Operation Manager Dashboard</h1>
          <div className="header-actions">
            <span className="welcome-text">
              Welcome, {user?.first_name || "Operation Manager"}
            </span>
            <button onClick={logout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          {/* Left Section - Department Management with Stats */}
          <div className="left-section">

            {/* Department Management Section */}
            <section className="department-section card">
              <div className="section-header">
                <h2>Department Management</h2>
              </div>
              <form onSubmit={handleCreateDepartment} className="department-form">
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Enter department name"
                    value={departmentName}
                    onChange={(e) => setDepartmentName(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn-primary">
                    Add Department
                  </button>
                </div>
              </form>

              {/* Department List */}
              <div className="department-list">
                <h3>Departments</h3>
                {departments.length === 0 ? (
                  <p className="no-data">No departments added yet</p>
                ) : (
                  <div className="list-container">
                    {departments.map((dept) => (
                      <div key={dept.id} className="list-item">
                        <span className="item-name">{dept.name}</span>
                        <button
                          onClick={() => deleteDepartment(dept.id)}
                          className="btn-danger btn-sm"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Technicians List */}
              <div className="technicians-list">
              <div className="section-header">
                <h3>Technicians</h3>
                <button
                    onClick={() => setShowTechnicianModal(true)}
                    className="btn-primary"
                  >
                    Create Technician
                  </button>
              </div>
                
                {technicians.length === 0 ? (
                  <p className="no-data">No technicians added yet</p>
                ) : (
                  <div className="tech-list-container">
                    {technicians.map((tech) => (
                      <div key={tech.id} className="list-item">
                        <div className="item-info">
                          <strong>{tech.first_name} {tech.last_name}</strong>
                          <span className="item-email">{tech.email}</span>
                          <span className="item-contact">{tech.contact}</span>
                          {tech.speciality && (
                            <span className="speciality-badge">
                              {tech.speciality}
                            </span>
                          )}
                          <span className="department-badge">
                            {tech.department_info?.name || "No Department Assigned"}
                          </span>
                        </div>
                        <span className="role-badge tech-badge">Technician</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Right Section - Academic Leadership */}
          <div className="right-section">
            {/* HOD/Dean Management Section */}
            <section className="management-section card">
              <div className="section-header">
                <h2>Administrator Management</h2>
                <button
                  onClick={() => setShowHODDeanModal(true)}
                  className="btn-primary"
                >
                  Create HOD/Dean
                </button>
              </div>

              {/* HODs List */}
              <div className="admins-list">
                <h3>Heads of Department</h3>
                {filterUsersByRole("HOD").length === 0 ? (
                  <p className="no-data">No HODs created yet</p>
                ) : (
                  <div className="list-container">
                    {filterUsersByRole("HOD").map((hod) => (
                      <div key={hod.id} className="list-item">
                        <div className="item-info">
                          <strong>{hod.first_name} {hod.last_name}</strong>
                          <span className="item-email">{hod.email}</span>
                          <span className="department-badge">
                            {hod.department_info?.name || "No Department Assigned"}
                          </span>
                        </div>
                        <span className="role-badge hod-badge">HOD</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Deans List */}
              <div className="admins-list">
                <h3>Deans</h3>
                {filterUsersByRole("DEAN").length === 0 ? (
                  <p className="no-data">No Deans created yet</p>
                ) : (
                  <div className="list-container">
                    {filterUsersByRole("DEAN").map((dean) => (
                      <div key={dean.id} className="list-item">
                        <div className="item-info">
                          <strong>{dean.first_name} {dean.last_name}</strong>
                          <span className="item-email">{dean.email}</span>
                          <span className="department-badge">
                            {dean.department_info?.name || "No Department Assigned"}
                          </span>
                        </div>
                        <span className="role-badge dean-badge">Dean</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Department Admins List */}
              <div className="admins-list">
                <div className="section-header">
                  <h3>Department Admins</h3>
                <button
                    onClick={() => setShowAdminModal(true)}
                    className="btn-primary"
                  >
                    Create Admin
                  </button>
                </div>
                
                {filterUsersByRole("DEPARTMENT_ADMIN").length === 0 ? (
                  <p className="no-data">No Department Admins created yet</p>
                ) : (
                  <div className="list-container">
                    {filterUsersByRole("DEPARTMENT_ADMIN").map((admin) => (
                      <div key={admin.id} className="list-item">
                        <div className="item-info">
                          <strong>{admin.first_name} {admin.last_name}</strong>
                          <span className="item-email">{admin.email}</span>
                          <span className="department-badge">
                            {admin.department_info?.name || "No Department Assigned"}
                          </span>
                        </div>
                        <span className="role-badge admin-badge">Admin</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Create HOD/Dean Modal */}
      {showHODDeanModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Create HOD/Dean</h3>
              <button
                onClick={() => setShowHODDeanModal(false)}
                className="close-btn"
              >
                × 
              </button>
            </div>
            <form onSubmit={handleCreateHODDean} className="modal-form">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  value={hodDeanForm.first_name}
                  onChange={(e) =>
                    setHodDeanForm({ ...hodDeanForm, first_name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  value={hodDeanForm.last_name}
                  onChange={(e) =>
                    setHodDeanForm({ ...hodDeanForm, last_name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={hodDeanForm.email}
                  onChange={(e) =>
                    setHodDeanForm({ ...hodDeanForm, email: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select
                  value={hodDeanForm.role}
                  onChange={(e) =>
                    setHodDeanForm({ ...hodDeanForm, role: e.target.value })
                  }
                  required
                >
                  <option value="HOD">Head of Department</option>
                  <option value="DEAN">Dean</option>
                </select>
              </div>
              <div className="form-group">
                <label>Department</label>
                <select
                  value={hodDeanForm.department}
                  onChange={(e) =>
                    setHodDeanForm({ ...hodDeanForm, department: e.target.value })
                  }
                  required
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Default Password</label>
                <input
                  type="text"
                  value={hodDeanForm.password}
                  readOnly
                  className="read-only-input"
                />
                <small className="password-hint">
                  Users will be prompted to change this password on first login
                </small>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  onClick={() => setShowHODDeanModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create {hodDeanForm.role === "HOD" ? "HOD" : "Dean"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Department Admin Modal */}
      {showAdminModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Create Department Admin</h3>
              <button
                onClick={() => setShowAdminModal(false)}
                className="close-btn"
              >
                × 
              </button>
            </div>
            <form onSubmit={handleCreateAdmin} className="modal-form">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  value={adminForm.first_name}
                  onChange={(e) =>
                    setAdminForm({ ...adminForm, first_name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  value={adminForm.last_name}
                  onChange={(e) =>
                    setAdminForm({ ...adminForm, last_name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={adminForm.email}
                  onChange={(e) =>
                    setAdminForm({ ...adminForm, email: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Department</label>
                <select
                  value={adminForm.department}
                  onChange={(e) =>
                    setAdminForm({ ...adminForm, department: e.target.value })
                  }
                  required
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Default Password</label>
                <input
                  type="text"
                  value={adminForm.password}
                  readOnly
                  className="read-only-input"
                />
                <small className="password-hint">
                  Users will be prompted to change this password on first login
                </small>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  onClick={() => setShowAdminModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

          {/* Create Technician Modal */}
      {showTechnicianModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Create Technician</h3>
              <button
                onClick={() => setShowTechnicianModal(false)}
                className="close-btn"
              >
                × 
              </button>
            </div>
            <form onSubmit={handleCreateTechnician} className="modal-form">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  value={technicianForm.first_name}
                  onChange={(e) =>
                    setTechnicianForm({ ...technicianForm, first_name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  value={technicianForm.last_name}
                  onChange={(e) =>
                    setTechnicianForm({ ...technicianForm, last_name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={technicianForm.email}
                  onChange={(e) =>
                    setTechnicianForm({ ...technicianForm, email: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Contact Number</label>
                <input
                  type="text"
                  value={technicianForm.contact}
                  onChange={(e) =>
                    setTechnicianForm({ ...technicianForm, contact: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Speciality</label>
                <input
                  type="text"
                  value={technicianForm.speciality}
                  onChange={(e) =>
                    setTechnicianForm({ ...technicianForm, speciality: e.target.value })
                  }
                  placeholder="e.g., Electrical, Plumbing, IT"
                />
              </div>
              <div className="form-group">
                <label>Department</label>
                <select
                  value={technicianForm.department}
                  onChange={(e) =>
                    setTechnicianForm({ ...technicianForm, department: e.target.value })
                  }
                  required
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Default Password</label>
                <input
                  type="text"
                  value={technicianForm.password}
                  readOnly
                  className="read-only-input"
                />
                <small className="password-hint">
                  Users will be prompted to change this password on first login
                </small>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  onClick={() => setShowTechnicianModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Technician
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuperAdminDashboard;

 