import React from "react";
import { FaRibbon, FaRobot, FaShieldAlt } from "react-icons/fa";

function About() {
  return (
    <section id="about" className="container py-5">

      <h2 className="text-center text-primary fw-bold mb-5">
        About Breast Cancer
      </h2>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">

              <FaRibbon
                size={50}
                className="text-danger mb-3"
              />

              <h4>Early Detection</h4>

              <p>
                Detecting breast cancer early can significantly improve
                treatment outcomes and increase survival rates.
              </p>

            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">

              <FaRobot
                size={50}
                className="text-primary mb-3"
              />

              <h4>AI Prediction</h4>

              <p>
                Our machine learning model analyses medical features and
                predicts whether a tumour is likely to be benign or malignant.
              </p>

            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0 h-100">
            <div className="card-body text-center">

              <FaShieldAlt
                size={50}
                className="text-success mb-3"
              />

              <h4>Research Purpose</h4>

              <p>
                This project is created for educational and research purposes
                and should not replace professional medical advice.
              </p>

            </div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default About;