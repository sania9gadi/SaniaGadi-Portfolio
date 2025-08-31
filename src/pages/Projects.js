  import React from "react";
  import { Link } from "react-router-dom";   // ✅ import
  import "./Projects.css";

  export default function Projects() {
    return (
      <section className="projects-section" id="projects">
        <div className="projects-container">

          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">Practical Implementations</p>

          <div className="projects-list">

            {/* Project 1 */}
            <div className="project-card">
              <h3 className="project-title">🎧 Audio Translator</h3>
              <p className="project-desc">
                A web application that translates audio input into different
                languages in real-time. Built using modern web technologies and
                APIs for seamless user experience.
              </p>
              <p className="project-tech">
                <strong>Tech Stack:</strong> React.js, Node.js, Express.js, MongoDB, Speech APIs
              </p>
              <div className="project-links">
                <a
                  href="https://github.com/sania9gadi/Audio-Translator-App"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  GitHub
                </a>

                {/* ✅ Explore button ab route open karega */}
                <Link to="/projects/audio-translator" className="btn btn-demo">
                  Explore My Project
                </Link>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card">
              <h3 className="project-title">🏗️ Wellmake Engineers</h3>
              <p className="project-desc">
                A professional website designed and developed for an engineering
                firm to showcase their services, products, and client inquiries.
              </p>
              <p className="project-tech">
                <strong>Tech Stack:</strong> MERN Stack (MongoDB, Express.js, React.js, Node.js)
              </p>
              <div className="project-links">
                <a
                  href="https://github.com/sania9gadi/wellmake_engineers_MERN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  GitHub
                </a>

                {/* ✅ Explore button ab route open karega */}
                <Link to="/projects/wellmake-engineers" className="btn btn-demo">
                  Explore My Project
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    );
  }
