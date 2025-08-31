import React, { useState } from "react";
import "./Certifications.css";

export default function Certifications() {
  const [showImage, setShowImage] = useState(false);

  return (
    <section className="certifications-section" id="certifications">
      <div className="certifications-container">
        <h2 className="section-title"> Certifications</h2>
        <p className="section-subtitle">Courses & Achievements</p>

        <div className="certifications-list">
          {/* Certification Card */}
          <div className="cert-card">
            <div className="cert-content">
              {/* Left Side - Text */}
              <div className="cert-info">
                <h3 className="cert-title">Gen AI Academy</h3>
                <p className="cert-org">Google Cloud</p>
                <p className="cert-org">
                  Key Skills: Vertex AI, Gemini API, Imagen, Streamlit, Multimodel RAG
                </p>
                <p className="cert-org">
                  Year: 2025
                </p>

                <button
                  className="btn"
                  onClick={() => setShowImage(true)}
                >
                  View Certificate
                </button>
              </div>

              {/* Right Side - Image */}
              <div className="cert-image">
                <img
                  src="/genai.jpg"   // ✅ public folder se load karega
                  alt="Certificate"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 Modal for Enlarged Image */}
      {showImage && (
        <div className="modal-overlay" onClick={() => setShowImage(false)}>
          <div className="modal-content">
            <img
              src="/genai.jpg"   // ✅ enlarged modal ke liye bhi
              alt="Certificate Preview"
            />
          </div>
        </div>
      )}
    </section>
  );
}
