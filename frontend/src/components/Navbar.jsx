import React from "react";
import { FaHeartbeat } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
      <div className="container">

        <Link className="navbar-brand fw-bold text-primary" to="/">
          <FaHeartbeat className="me-2" />
          Breast Cancer AI
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbar">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#about">About</a>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/diagnosis">Diagnosis</Link>
            </li>

          </ul>

          <button className="btn btn-primary ms-3" onClick={() => navigate("/diagnosis")}>
            Get Started
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;
