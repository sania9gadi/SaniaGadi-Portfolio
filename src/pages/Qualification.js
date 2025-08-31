import React from "react";
import "./Qualification.css";

export default function Qualification() {
  return (
    <section className="qualification" id="about">
      <div className="qualification-container">

        <h2 className="section-title">My Qualification</h2>
        <p className="section-subtitle">Education Background</p>

        {/* Education Section */}
        <div className="edu-skills">
          <div className="education">
            <h3>Education 🎓</h3>

            {/* Card 1 */}
            <div className="edu-card">
              <span className="edu-year">2023 - Present</span>
              <p className="edu-title">Bachelor's of Computer Applications</p>
              <p className="edu-institute">
                Jagan Institute of Management Studies, Rohini Sec.5
              </p>
              <p className="edu-details">CGPA: 9.28</p>
            </div>

            {/* Card 2 */}
            <div className="edu-card">
              <span className="edu-year">2021 - 2023</span>
              <p className="edu-title">CBSE (Senior Secondary)</p>
              <p className="edu-institute">
                Queen Mary's School Northend, Model Town, Delhi 10009
              </p>
              <p className="edu-details">
                Percentage: 82.2% | Subjects: Physics, Chemistry, Mathematics,
                Computer Science, English
              </p>
            </div>

            {/* Card 3 */}
            <div className="edu-card">
              <span className="edu-year">2019 - 2021</span>
              <p className="edu-title">CBSE (Secondary)</p>
              <p className="edu-institute">
                Queen Mary's School Northend, Model Town, Delhi 10009
              </p>
              <p className="edu-details">
                Percentage: 88.2% | Subjects: Mathematics, Science, Social
                Studies, English, Hindi
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
