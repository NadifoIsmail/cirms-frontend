import React from "react";
import "../styles/Navbar.scss";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate()

  return (
    <div className="navbar">
      <img className="navbar-logo" src="/cirms.png" alt="cirms logo"/>
      <div className="btn">
        <button className="sign-up-btn" onClick={(e)=> {e.preventDefault();navigate("/register")}}>Register</button>
        <button className="sign-in-btn" onClick={(e)=> {e.preventDefault();navigate("/login")}}>Login</button>
      </div>
    </div>
  );
}
