import React from "react";
import { Typewriter } from "react-simple-typewriter";
import "./Home.css";

export default function Home() {
  return (
    <section className="home" id="home">
      <div className="home-container">

        {/* Left Side Content */}
        <div className="home-text">
          <h2>Hello, I'm</h2>
          <h1 className="name">Sania Gadi</h1>

          {/* Animated Roles */}
          <h3 className="role">
            <Typewriter
              words={[
                "AI/ML Learner",
                "Tech Enthusiast 💻",
                "Web Developer 🌐",
                "AI Research Explorer 🤖"
              ]}
              loop={0} // infinite loop
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </h3>

          <p>
            To pursue a career in Artificial Intelligence and Machine Learning,
            where I can apply my knowledge of programming, data analysis, and
            problem-solving to develop intelligent solutions. I aim to enhance my
            expertise in AI/ML while contributing to innovative projects that
            create real-world impact.
          </p>

          <div className="home-buttons">
            <a href="#projects" className="btn">View Projects</a>
            <a href="#contact" className="btn secondary">Contact Me</a>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="home-img">
          <img src="/profile.jpg" alt="Sania Gadi" />
        </div>
      </div>
    </section>
  );
}
