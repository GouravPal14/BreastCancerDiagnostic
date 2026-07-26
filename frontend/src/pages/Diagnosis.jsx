import React, { useState } from "react";
import axios from "axios";

// Display labels shown in the form (order matches sklearn feature names)
const featureLabels = [
  "Mean Radius",
  "Mean Texture",
  "Mean Perimeter",
  "Mean Area",
  "Mean Smoothness",
  "Mean Compactness",
  "Mean Concavity",
  "Mean Concave Points",
  "Mean Symmetry",
  "Mean Fractal Dimension",
  "Radius SE",
  "Texture SE",
  "Perimeter SE",
  "Area SE",
  "Smoothness SE",
  "Compactness SE",
  "Concavity SE",
  "Concave Points SE",
  "Symmetry SE",
  "Fractal Dimension SE",
  "Worst Radius",
  "Worst Texture",
  "Worst Perimeter",
  "Worst Area",
  "Worst Smoothness",
  "Worst Compactness",
  "Worst Concavity",
  "Worst Concave Points",
  "Worst Symmetry",
  "Worst Fractal Dimension",
];

const initialForm = {};
featureLabels.forEach((label) => {
  initialForm[label] = "";
});

function Diagnosis() {
  const [formData, setFormData] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e, label) => {
    setFormData({ ...formData, [label]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    // Validate all fields are filled
    for (const key in formData) {
      if (formData[key] === "" || formData[key] === null) {
        setError(`Please fill in all fields. Missing: ${key}`);
        return;
      }
    }

    // Convert to float array
    const features = featureLabels.map((label) => parseFloat(formData[label]));

    setLoading(true);

    try {
      const res = await axios.post("/predict", {
        features,
      });

      setResult(res.data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Failed to connect to the server. Make sure the backend is running on port 5000."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(initialForm);
    setResult(null);
    setError("");
  };

  return (
    <div
      className="container-fluid"
      style={{
        paddingTop: "100px",
        paddingBottom: "50px",
        background: "#f4f9ff",
        minHeight: "100vh",
      }}
    >
      <div className="container">
        <h2 className="text-center text-primary fw-bold mb-4">
          AI Breast Cancer Diagnosis
        </h2>
        <p className="text-center text-muted mb-5">
          Enter the 30 cell nucleus features from a Fine Needle Aspiration (FNA)
          to get an AI-powered prediction.
        </p>

        {error && (
          <div className="alert alert-danger text-center">{error}</div>
        )}

        {result && (
          <div
            className={`alert text-center fw-bold fs-5 ${
              result.meaning === "Malignant" ? "alert-danger" : "alert-success"
            }`}
          >
            Prediction: <span className="text-uppercase">{result.prediction}</span> — {result.meaning}
            <br />
            Confidence: {result.confidence}%
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="card shadow p-4">
            <div className="row">
              {featureLabels.map((label) => (
                <div className="col-md-4 mb-3" key={label}>
                  <label className="form-label fw-semibold">{label}</label>
                  <input
                    type="number"
                    step="any"
                    className="form-control"
                    placeholder={`Enter ${label}`}
                    value={formData[label]}
                    onChange={(e) => handleChange(e, label)}
                    required
                  />
                </div>
              ))}
            </div>

            <div className="text-center mt-4 d-flex justify-content-center gap-3">
              <button
                type="submit"
                className="btn btn-primary btn-lg px-5"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Predicting...
                  </>
                ) : (
                  "Predict"
                )}
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary btn-lg px-5"
                onClick={handleReset}
              >
                Reset
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Diagnosis;

