// ReportForm.jsx
import React, { useState } from "react";
import "../styles/ReportForm.scss";
import DragDrop from "./DragDrop";
import { useReports } from "../hooks/useReport";
import { toast } from "react-toastify";

export default function ReportForm() {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    description: "",
    image_file: null,
    category:"",
    department_id:null,
  });
  const { createReport, fetchReports } = useReports();

  const handleInputValue = (field) => (e) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSubmitBtn = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.title.trim()) {
      toast.error("Please enter a title for the report");
      return;
    }

    if (!formData.location.trim()) {
      toast.error("Please enter the location of the issue");
      return;
    }

    if (!formData.description.trim()) {
      toast.error("Please provide a description of the issue");
      return;
    }
    if(formData.category === "Electrical & Power" || formData.category === "Plumbing & Water" || formData.category === "Building/Structural" ){
      formData.department_id =2;
    }

    if(formData.category === "Network/Internet" || formData.category === "ICT & Technology" ){
      formData.department_id =1;
    }

    if(formData.category === "Security & Safety" ){
      formData.department_id =3;
    }

    const form = new FormData();
    for (const key in formData) {
      if (formData[key] !== null && formData[key] !== "") {
        form.append(key, formData[key]);
      }
    }

    const response = await createReport(form);
    if (response.success) {
      setFormData({
        title: "",
        location: "",
        description: "",
        image_file: null,
        category:"",
      });
      toast.success("Report submitted successfully!");
      await fetchReports();
    } else {
      toast.error(response.message || "Failed to submit report");
    }
  };

  const handleClearBtn = (e) => {
    e.preventDefault();
    setFormData({
      title: "",
      location: "",
      description: "",
      image_file: null,
      category:""
    });
    toast.info("Form cleared");
  };

  return (
    <div className="report-form">
      <div className="content">
        <div className="form-row">
          <div className="form-group compact">
            <label htmlFor="report-title">Issue Title *</label>
            <input
              id="report-title"
              name="report-title"
              type="text"
              placeholder="Brief description of the problem"
              value={formData.title}
              onChange={handleInputValue("title")}
              required
            />
          </div>

          <div className="form-group compact">
            <label htmlFor="report-location">Location *</label>
            <input
              id="report-location"
              name="report-location"
              type="text"
              placeholder="Where is the issue located?"
              value={formData.location}
              onChange={handleInputValue("location")}
              required
            />
          </div>
        </div>

        <div className="form-group compact">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            placeholder="Please provide detailed information about the issue..."
            rows="2"
            value={formData.description}
            onChange={handleInputValue("description")}
            required
          ></textarea>
        </div>
        <div className="form-group compact">
          <label htmlFor="category">Category *</label>
          <select name="category" id="category" value={formData.category} onChange={handleInputValue("category")} required>
            <option value="">Select a category</option>
            <option value="Electrical & Power">Electrical & Power</option>
            <option value="Plumbing & Water">Plumbing & Water</option>
            <option value="Network/Internet">Network/Internet</option>
            <option value="Building/Structural">Building/Structural</option>
            <option value="ICT & Technology">ICT & Technology</option>
            <option value="Security & Safety">Security & Safety</option>
            <option value="Cleaning & Sanitation">Cleaning & sanitation</option> 
            <option value="Environment & Landscaping">Environment & Landscaping</option>  
          </select>
        </div>


        <div className="form-group compact">
          <label className="photo-label">
           
            Add Photos (Optional)
          </label>
          <div className="drag-drop">
            <DragDrop setFormData={setFormData} formData={formData} />
          </div>
        </div>

        <div className="btn-section compact">
          <button className="clear-btn" onClick={handleClearBtn}>
            Clear
          </button>
          <button className="submit-btn" onClick={handleSubmitBtn}>
            Submit
          </button>
        </div>

        <div className="form-footer">
          <span className="required-note">* Required fields</span>
        </div>
      </div>
    </div>
  );
}