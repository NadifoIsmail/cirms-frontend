import React, { useState, useEffect } from "react";
import "../styles/UpdateReportModal.scss";
// import DragDrop from "./DragDrop";
import { useReports } from "../hooks/useReport";
import { toast } from "react-toastify";

export default function UpdateReportModal({ open, setOpen, id }) {
  const { singleReport, fetchReportById, updateReport} = useReports();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    priority: "",
    location: "",
    description: "",
  });

  useEffect(() => {
    if (singleReport) {
      setFormData({
        title: singleReport.title || "",
        category: singleReport.category || "",
        priority: singleReport.priority || "",
        location: singleReport.location || "",
        description: singleReport.description || "",
      });
    }
  }, [singleReport]);
 

  const handleInputValue = (field) => (e) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleClearBtn = (e) => {
    e.preventDefault();
    setFormData({
      title: "",
      category: "",
      priority: "",
      location: "",
      description: "",
      image_file: null,
    });
  };

  const handleSubmitBtn = async() => {
    const result = await updateReport(id,formData)
    if(result.success){
        setOpen(false)
        toast.success("Report updated successfully!")
    }
  }

  useEffect(() => {
    if (open) {
      fetchReportById(id);
    }
  }, [open, id]);

  return (
    <>
      {open && (
        <div className="report-modal-overlay">
          <div className="report-modal">
            <button
              className="close-btn"
              onClick={() => {
                setOpen(false);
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
            <div className="content">
              <h1>Update Report </h1>
              <label for="report-title">What's the problem?</label>
              <input
                name="report-title"
                type="text"
                value={formData.title}
                onChange={handleInputValue("title")}
              />
              <span className="category">Category</span>
              <div className="grid-btn">
                <button
                  value="Electrical"
                  className={
                    formData.category === "Electrical" ? "selected" : ""
                  }
                  onClick={handleInputValue("category")}
                >
                  Electrical
                </button>
                <button
                  value="Plumbing"
                  className={formData.category === "Plumbing" ? "selected" : ""}
                  onClick={handleInputValue("category")}
                >
                  Plumbing
                </button>
                <button
                  value="Furniture"
                  className={
                    formData.category === "Furniture" ? "selected" : ""
                  }
                  onClick={handleInputValue("category")}
                >
                  Furniture
                </button>
                <button
                  value="HVAC"
                  className={formData.category === "HVAC" ? "selected" : ""}
                  onClick={handleInputValue("category")}
                >
                  HVAC
                </button>
                <button
                  value="Internet"
                  className={formData.category === "Internet" ? "selected" : ""}
                  onClick={handleInputValue("category")}
                >
                  Internet
                </button>
                <button
                  value="Other"
                  className={formData.category === "Other" ? "selected" : ""}
                  onClick={handleInputValue("category")}
                >
                  Other
                </button>
              </div>
              <label for="report-location">Location</label>
              <input
                name="report-location"
                type="text"
                value={formData.location}
                onChange={handleInputValue("location")}
              />
              <label for="priority">Urgency level</label>
              <select
                name="priority"
                id="priority"
                value={formData.priority}
                onChange={handleInputValue("priority")}
              >
                <option value="" default>
                  select
                </option>
                <option value="high">high</option>
                <option value="medium">medium</option>
                <option value="low">low</option>
              </select>
              <label for="description">Description</label>
              <textarea
                name="description"
                placeholder="[please provide more details about the issue...]"
                rows="3"
                value={formData.description}
                onChange={handleInputValue("description")}
              ></textarea>
              {/* <span className="photo">Add photos(optional)</span>
              <div className="drag-drop">
                <DragDrop id={id} />
              </div> */}
              <div className="btn-section">
                <button className="clear-btn" onClick={handleClearBtn}>Clear</button>
                <button className="submit-btn" onClick={handleSubmitBtn}>Submit</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
