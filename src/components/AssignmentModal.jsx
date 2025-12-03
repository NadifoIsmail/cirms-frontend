import React, { useState, useRef, useEffect } from "react";
import "../styles/AssignmentModal.scss";
import { useTechnician } from "../hooks/useTechnician";
import { useReports } from "../hooks/useReport";
import { toast } from "react-toastify";

export default function AsignmentModal({ open, setOpen, id }) {
  const { technicians, fetchTechnicians } = useTechnician();
  const technicianNo = technicians.length;
  const [formData, setFormData] = useState({
    technician: null,
    schedule_date: "",
    priority: "",
    is_assigned: true
  });
  const { updateReport, fetchReports } = useReports();
  const [openTechnicians, setOpenTechnicians] = useState(false);

  const inputRef = useRef(null);

  const handleMouseDown = (e) => {
    const select = e.target;
    if (select.options.length > 5) {
      select.size = 5;
    }
  };

  const handleSelectChange = (e) => {
    e.target.size = 0;
    setOpenTechnicians(false);
  };

  const handleSelectBlur = (e) => {
    e.target.size = 0;
    setOpenTechnicians(false);
  };

  const handleInputValue = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleAssignBtn = async () => {
    const form = new FormData();
    
    if (formData.technician) {
      form.append("technician_id", formData.technician);
    }

    for (const key in formData) {
      if (key !== "technician" && formData[key] !== "") {
        form.append(key, formData[key]);
      }
    }

    const result = await updateReport(id, form);
    if (result.success) {
      await fetchReports();
      setFormData({
        technician: null,
        schedule_date: "",
        priority: "",
      });
      toast.success("Report assigned successfully!");
      setOpen(false);
    }
  };

  useEffect(() => {
    fetchTechnicians();
  }, [open]);

  return (
    <>
      {open && (
        <div className="assignment-modal-overlay">
          <div className="assignment-modal">
            <button
              className="close-btn"
              onClick={() => {
                setOpen(false);
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 6L6 18M6 6l12 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="modal-content">
              <div className="modal-header">
                <h1>Assign Technician</h1>
              </div>
              
              {/* Technician Selection */}
              <div className="form-section">
                <label htmlFor="technician-select" className="form-label">
                  <span className="label-text">Select Technician</span>
                  <span className="required-asterisk">*</span>
                </label>
                <select
                  id="technician-select"
                  name="select-technician"
                  onFocus={() => setOpenTechnicians(true)}
                  onBlur={handleSelectBlur}
                  onChange={(e) => {
                    handleSelectChange(e);
                    handleInputValue("technician")(e);
                  }}
                  onMouseDown={handleMouseDown}
                  value={formData.technician || ""}
                  className="form-select"
                  required
                >
                  <option value="">
                    {technicians && technicianNo > 0
                      ? "Choose a technician..."
                      : "No technicians available"}
                  </option>
                  {technicians &&
                    technicianNo > 0 &&
                    technicians.map((technician) => (
                      <option key={technician.id} value={technician.id}>
                        {technician.first_name} {technician.last_name} 
                        &nbsp;•&nbsp;{technician.speciality}
                      </option>
                    ))}
                </select>
              </div>

              {/* Priority Selection */}
              <div className="form-section">
                <label htmlFor="priority-select" className="form-label">
                  <span className="label-text">Priority Level</span>
                  <span className="required-asterisk">*</span>
                </label>
                <select
                  id="priority-select"
                  onChange={handleInputValue("priority")}
                  value={formData.priority || ""}
                  className="form-select"
                  required
                >
                  <option value="">Select priority level</option>
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
              </div>

              {/* Schedule Date */}
              <div className="form-section">
                <label htmlFor="date" className="form-label">
                  <span className="label-text">Schedule Date</span>
                  <span className="required-asterisk">*</span>
                </label>
                <input
                  id="date"
                  type="date"
                  className="date-input"
                  value={formData.schedule_date}
                  onChange={handleInputValue("schedule_date")}
                  required
                />
              </div>

              {/* Action Buttons */}
              <div className="btn-section">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setOpen(false)}
                  type="button"
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleAssignBtn}
                  disabled={!formData.technician || !formData.schedule_date || !formData.priority}
                  type="button"
                >
                  Assign Technician
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}