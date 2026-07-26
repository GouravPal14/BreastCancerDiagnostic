import React from "react";
import { FaHeartbeat } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        background: "#f4f9ff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div className="text-center">

        <FaHeartbeat
          size={90}
          color="#0d6efd"
        />

        <h1
          className="mt-4"
          style={{
            fontWeight: "700",
            color: "#0d6efd"
          }}
        >
          Breast Cancer Diagnosis System
        </h1>

        <p
          className="lead mt-3"
          style={{
            maxWidth: "700px"
          }}
        >
          AI Powered Breast Cancer Detection using
          Machine Learning and Artificial Intelligence.
        </p>

        <button
          className="btn btn-primary btn-lg mt-4"
          onClick={() => navigate("/diagnosis")}
        >
          Start Diagnosis
        </button>

      </div>
    </div>
  );
};

export default Hero;
