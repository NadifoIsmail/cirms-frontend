import React, { useState } from "react";
import "../styles/Login.scss";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {login} = useAuth()
  const navigate = useNavigate()

  
  const handleShowPassword = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };

  const handleEmail = (e) => {
    const value = e.target.value;
    setEmail(value);
  };
  const handlePassword = (e) => {
    const value = e.target.value;
    setPassword(value);
  };

  const handleSignInBtn = async(e) => {
    e.preventDefault()
    const response = await login(email,password)
    if(response.success){
      if(response.user.role === "DEPARTMENT_ADMIN" ){
        toast.success("Department Administrator login successful!")
        navigate("/deptadmin/dashboard")
      }
      else if(response.user.role === "SUPER_ADMIN"){
        toast.success("Operational manager login successful!")
        navigate("/superadmin/dashboard")
      }
      else if(response.user.role === "HOD"){
        toast.success("Head of Department login successful!")
        navigate("/hod/dashboard")
      }
      else if(response.user.role === "DEAN"){
        toast.success("Dean login successful!")
        navigate("/dean/dashboard")
      }
      else if(response.user.role === "TECHNICIAN"){
        toast.success("Technician login successful!")
        navigate("/technician/dashboard")
      }
      else{
        toast.success("Student login successful!")
        navigate("/student/dashboard")
      }
    }
    else{
      toast.error("Error occured while logging in! Try again")
      navigate("/")
    }
  }

  return (
    <div className="sign-in-page">
      <div className="sign-in-section">
        <img className="logo" src="/cirms.png" alt="cirms logo" />
        <div className="horizontal-line"></div>
        <div className="sign-in-header">
          <h1>Sign in to your account</h1>
          <h3>Access your campus issue reporting dashboard</h3>
        </div>
        <form className="sign-in-form">
          <div className="inputs">
            <input
              value={email}
              className={`${email && "has-value"}`}
              onChange={handleEmail}
              type="text"
            />
            <label htmlFor="email">Email</label>
          </div>
          <div className="inputs">
            <input
              value={password}
              className={`${password && "has-value"}`}
              onChange={handlePassword}
              type={showPassword? "text" : "password"}
            />
            <label htmlFor="password">Password</label>
            {showPassword ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
                id="Invisible-2--Streamline-Core"
                height="24"
                width="24"
                onClick={(e) => handleShowPassword(e)}
              >
                <desc>
                  Invisible 2 Streamline Icon: https://streamlinehq.com
                </desc>
                <g id="invisible-2">
                  <path
                    id="Ellipse 54"
                    stroke="#000000"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M1.67944 4.2063c0.97322 1.80867 2.99044 3.05121 5.32109 3.05121S11.3484 6.01497 12.3216 4.2063"
                    stroke-width="1"
                  ></path>
                  <path
                    id="Vector 1140"
                    stroke="#000000"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M2.74906 5.59619 0.5 7.48106"
                    stroke-width="1"
                  ></path>
                  <path
                    id="Vector 1142"
                    stroke="#000000"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M5.41605 7.0663 4.33311 9.79362"
                    stroke-width="1"
                  ></path>
                  <path
                    id="Vector 1143"
                    stroke="#000000"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M11.2509 5.59619 13.5 7.48106"
                    stroke-width="1"
                  ></path>
                  <path
                    id="Vector 1144"
                    stroke="#000000"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m8.58017 7.0663 1.08294 2.72732"
                    stroke-width="1"
                  ></path>
                </g>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
                id="Eye-Optic--Streamline-Core"
                height="24"
                width="24"
                onClick={(e) => handleShowPassword(e)}
              >
                <desc>Eye Optic Streamline Icon: https://streamlinehq.com</desc>
                <g id="eye-optic--health-medical-eye-optic">
                  <path
                    id="Vector 2095"
                    stroke="#000000"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6.99989 3.29974c-4.2596 0 -6.047986 4.5219 -6.047986 4.60013C0.951904 7.97811 2.74029 12.5 6.99989 12.5c4.25961 0 6.04801 -4.52189 6.04801 -4.60013 0 -0.07823 -1.7884 -4.60013 -6.04801 -4.60013"
                    stroke-width="1"
                  ></path>
                  <path
                    id="Vector 2096"
                    stroke="#000000"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M2.2991 5.65812 0.5 3.91425"
                    stroke-width="1"
                  ></path>
                  <path
                    id="Vector 2097"
                    stroke="#000000"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M5.12438 3.6123 4.4563 1.5"
                    stroke-width="1"
                  ></path>
                  <path
                    id="Vector 2099"
                    stroke="#000000"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M11.7288 5.68941 13.5 3.91425"
                    stroke-width="1"
                  ></path>
                  <path
                    id="Vector 2100"
                    stroke="#000000"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M8.87964 3.61231 9.54375 1.5"
                    stroke-width="1"
                  ></path>
                  <path
                    id="Ellipse 1919"
                    stroke="#000000"
                    d="M5.258 7.9a1.742 1.742 0 1 0 3.484 0 1.742 1.742 0 1 0 -3.484 0"
                    stroke-width="1"
                  ></path>
                </g>
              </svg>
            )}

          </div>
          <button className="sign-in-btn" onClick={handleSignInBtn}>Sign in with Email</button>
        </form>
        <div className="sign-in-text">
          <p>
            Don't have an account?{" "}
            <Link to={"/register"} className="link">
              Sign up here
            </Link>
          </p>
          <Link to={"/"} className="link">
            Go back home
          </Link>
        </div>
      </div>
    </div>
  );
}
