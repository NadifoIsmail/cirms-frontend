import React, { useState, useEffect } from "react";
import "../styles/UpdateAssignmentModal.scss";
import { useReports } from "../hooks/useReport";
import { useTechnician } from "../hooks/useTechnician";
import { toast } from "react-toastify";

export default function UpdateAssignmentModal({ open, setOpen, id }) {
  const [formData, setFormData] = useState({
    technician: null,
    schedule_date: "",
    progress: "",
    internal_notes: "",
  });
  const { fetchReports, fetchReportById, singleReport, updateReport } =
    useReports();
  const { technicians, fetchTechnicians } = useTechnician();
  const [originalReport, setOriginalReport] = useState({
  schedule_date: "",
  internal_notes: "",
});

  const technicianNo = technicians.length;
  const [openForm, setOpenForm] = useState(false);

  const [openTechnicians, setOpenTechnicians] = useState(false);

  const handleMouseDown = (e) => {
    const select = e.target;
    if (select.options.length > 5) {
      select.size = 5;
    }
  };
  const handleSelectChange = (e) => {
    e.target.size = 0;
    // setIsVisible(false);
    // setTechnicianValue(e.target.value);
    setOpenForm(false);
  };
  const handleSelectBlur = (e) => {
    e.target.size = 0;
    // if(openForm){
    //     setIsVisible(true)
    // }else{
    //     setIsVisible(false)
    // }
  };

  const handleInputValue = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

 

  // FIXED: Format date for input field (YYYY-MM-DD)
  const formatDateForInput = (dateString) => {
    if (!dateString) return "";
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "";
      
      return date.toISOString().split('T')[0];
    } catch (error) {
      console.error('Error formatting date for input:', error);
      return "";
    }
  };

  const handleUpdateBtn = async () => {
    const form = new FormData();

    // Ensure you’re sending technician_id as a number (not object)
    if (formData.technician) {
      const techId =
        typeof formData.technician === "object"
          ? formData.technician.id
          : formData.technician;
      form.append("technician_id", techId);
    }

    // Append other fields
    for (const key in formData) {
      if (key !== "technician" && formData[key] !== "") {
        form.append(key, formData[key]);
      }
    }

    for (const [key, value] of form.entries()) {
      console.log("form entry →", key, value);
    }
    const result = await updateReport(id, form);
    if (result.success) {
      await fetchReports();
      setFormData({
        technician: null,
        schedule_date: "",
        progress: "",
        internal_notes: "",
      });
      toast.success("Report updated successfully!")
      setOpen(false);
    }
  };

  useEffect(() => {
    fetchTechnicians();
    fetchReportById(id);
  }, [open]);


  // useEffect(() => {
  //   if (singleReport) {
  //     const scheduleDate = singleReport.schedule_date
  //       ? new Date(singleReport.schedule_date).toISOString().split("T")[0]
  //       : "";
  //     setFormData({
  //       technician: singleReport.technician || "",
  //       schedule_date: scheduleDate || "",
  //       progress: singleReport.progress || "",
  //       internal_notes: singleReport.internal_notes || "",
  //     });
  //   }
  // }, [singleReport]);

  // FIXED: Improved data setting with proper date handling
  useEffect(() => {
    if (singleReport) {
      console.log("Single Report Data:", singleReport); // Debug log
      
      const scheduleDate = formatDateForInput(singleReport.schedule_date);

      // Store original values
      setOriginalReport({
        schedule_date: singleReport.schedule_date || "",
        internal_notes: singleReport.internal_notes || "",
      });

      // Editable form values
      setFormData({
        technician: singleReport.technician || "",
        schedule_date: scheduleDate || "",
        progress: singleReport.progress || "",
        internal_notes: singleReport.internal_notes || "",
      });
    }
  }, [singleReport]);


  return (
    <>
      {open && (
        <div className="assignment-modal-overlay">
          <div className="assignment-modal">
            <button
              className="close-btn"
              onClick={() => {
                setOpen(false);
                setOpenForm(false);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="-0.5 -0.5 16 16"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke="#000000"
                id="X--Streamline-Mynaui"
                height="16"
                width="16"
              >
                <desc>X Streamline Icon: https://streamlinehq.com</desc>
                <path
                  d="M11.25 3.75 3.75 11.25M3.75 3.75l7.5 7.5"
                  stroke-width="1"
                ></path>
              </svg>
            </button>
            <div className="modal-content">
              <h1>Update Assignment</h1>
              <div className="technician-section">
                <div className="name-sec">
                  <span className="name-input">Current Technician</span>
                  <div className="current-input">
                    <span>
                      {singleReport?.technician
                        ? `${singleReport.technician.first_name} ${singleReport.technician.last_name}`
                        : "-"}
                    </span>
                  </div>
                </div>
                <select
                  name="change-technician"
                  onClick={() => {
                    // setOpenTechnicians(true);
                    setOpenForm(false);
                    // setIsVisible(true);
                  }}
                  onBlur={handleSelectBlur}
                  onChange={(e) => {
                    handleSelectChange(e);
                    handleInputValue("technician")(e);
                  }}
                  onMouseDown={handleMouseDown}
                >
                  <option value="">
                    {technicians && technicianNo > 0
                      ? "Change Technician"
                      : "No technicians"}
                  </option>
                  {technicians &&
                    technicianNo > 0 &&
                    technicians.map((technician) => (
                      <option key={technician.id} value={technician.id}>
                        {technician.first_name} {technician.last_name}
                        &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;{" "}
                        {technician.speciality}
                      </option>
                    ))}
                </select>
                
              </div>
              <div className="schedule-section">
                <h4>Scheduling</h4>
                <div className="schedule-form">
                  <div className="date-status">
                    <div className="date">
                      <label htmlFor="date" className="form-label">
                        Date:
                      </label>
                      <input
                        id="date"
                        type="date"
                        className="date-input"
                        value={formData.schedule_date}
                        onChange={handleInputValue("schedule_date")}
                     
                      />
                    </div>
                   
                  </div>
                </div>
              </div>
             
              <div className="btn-section">
                <button
                  className="cancel-btn"
                  onClick={() => {
                    setOpen(false);
                  }}
                >
                  Cancel
                </button>
                <button className="assign-btn" onClick={handleUpdateBtn}>
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
