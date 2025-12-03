import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "../styles/LandingPage.scss";
import Footer from "../components/Footer";

function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="landing-page">
      <div className="navbar-section">
        <Navbar />
      </div>
      <div className="main-section">
        <div className="landing-section">
          <h1>Report campus issues and get faster solutions</h1>
          <p>
            Campus Infrastructure Reporting and Maintenance System streamlines
            problem reporting for students and administrators.
            <br />
            Instantly track and resolve campus challenges with our user-friendly
            platform.
          </p>
          <div className="landing-btn">
            <button className="report-btn" onClick={(e) => {e.preventDefault();navigate("/login")}}>Report</button>
            <a className="learn-btn" href="#process-section">Learn more</a>
          </div>
        </div>
        <div className="features-section">
          <h1>Powerful features for campus issue management</h1>
          <p>
            Simplify campus problem resolution with our comprehensive tracking
            system.
          </p>
          <div className="card-section">
            <div className="card">
              <span>Fast</span>
              <h3>Instant reporting and tracking</h3>
              <p className="card-text">
                Submit issues quickly and monitor progress in real time.
              </p>
            </div>
            <div className="card">
              <span>Easy</span>
              <h3>Simple user interface</h3>
              <p className="card-text">
                Navigate the platform with minimal technical knowledge.
              </p>
            </div>
            <div className="card">
              <span>Transparent</span>
              <h3>Clear issue resolution process</h3>
              <p className="card-text">
                Follow your issue from submission to complete resolution.
              </p>
            </div>
          </div>
        </div>
        <div className="process-section" id="process-section">
          <h1>How CIRMS works</h1>
          <p>Three simple steps to resolve campus issues efficiently</p>
          <div className="steps">
            <div className="step">
              <span>Step</span>
              <h3>Report your issue</h3>
              <p className="step-text">
                Provide details and information about the campus problem.
              </p>
            </div>
            <div className="step">
              <span>Track</span>
              <h3>Monitor issue status</h3>
              <p className="step-text">
                Follow the progress of your reported issue in real time.
              </p>
            </div>
            <div className="step">
              <span>Resolve</span>
              <h3>Confirm issue resolution</h3>
              <p className="step-text">
                Verify that the campus problem has been completely addressed.
              </p>
            </div>
          </div>
        </div>
        <div className="access-section">
          <h1>Dedicated portals for students and administrators</h1>
          <p>
            Secure and specialized login paths for different campus user groups
          </p>
          <div className="portal-section">
            <div className="portal">
              <h4>Student portal</h4>
              <p className="portal-text">
                Submit and track issues specific to student experiences and
                needs.
              </p>
            </div>
            <div className="portal">
              <h4>Admin portal</h4>
              <p className="portal-text">
                Manage and resolve campus issues with comprehensive
                administrative tools.
              </p>
            </div>
          </div>
          <button className="login-btn" onClick={(e) => {e.preventDefault();navigate("/login")}}>
            Login
          </button>
        </div>
      </div>
      <div className="footer"><Footer/></div>
    </div>
  );
}

export default LandingPage;
