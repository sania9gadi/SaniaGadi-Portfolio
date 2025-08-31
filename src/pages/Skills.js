import React from "react";
import "./Skills.css";

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">Technical Expertise</p>

        <div className="skills-list">

          {/* Programming Languages */}
          <div className="skill-card">
            <h3 className="skill-title">Programming Languages 💻</h3>
            <ul>
              <li>Python</li>
              <li>Java</li>
              <li>C / C++</li>
              <li>PHP</li>
            </ul>
          </div>

          {/* Web Development */}
          <div className="skill-card">
            <h3 className="skill-title">Web Development 🌐</h3>
            <ul>
              <li>HTML / CSS / JavaScript</li>
              <li>React.js</li>
              <li>Node.js / Express.js</li>
              <li>Flask</li>
              <li>Streamlit</li>
            </ul>
          </div>

          {/* Databases */}
          <div className="skill-card">
            <h3 className="skill-title">Databases 🗄️</h3>
            <ul>
              <li>MySQL</li>
              <li>MongoDB</li>
            </ul>
          </div>

          {/* Tools */}
          <div className="skill-card">
            <h3 className="skill-title">Tools & Platforms ⚙️</h3>
            <ul>
              <li>Postman</li>
              <li>Thunder Client</li>
              <li>VS Code</li>
              <li>Git & GitHub</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
