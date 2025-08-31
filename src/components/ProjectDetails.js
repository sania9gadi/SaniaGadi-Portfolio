import React from "react";
import { useParams } from "react-router-dom";
import "./ProjectDetails.css";

function ProjectDetails() {
  const { id } = useParams();

  // 🔹 Projects Data
  const projects = {
    "audio-translator": {
      title: "🎧 Audio Translator",
      description:
        "A web application that translates audio input into different languages in real-time using modern APIs and AI.",
      screenshots: ["/a2.png", "/a3.png", "/a1.png"],
      tech: "React.js, Node.js, Express.js, MongoDB, Speech APIs",
      github: "https://github.com/sania9gadi/Audio-Translator-App",
      audio: "/audio1.mp3",
    },
    "wellmake-engineers": {
      title: "🏗️ Wellmake Engineers",
      description: [
        "Engineering-driven company providing industrial equipment manufacturing, customized solutions, and automation systems.",
        "Product categories with images, brochures, and technical details.",
        "Inquiry system for potential clients.",
        "Testimonial section to highlight customer trust.",
        "Responsive, user-friendly design with dark mode support.",
        "Brochure download & product detail pages.",
        "Impact: Enhanced digital visibility, client engagement, and brand value."
      ],
      screenshots: [
        "/wA.png","/wB.png","/wC.png","/wD.png","/wE.png","/WW.jpg",
        "/w1.jpg","/w2.jpg","/w3.jpg","/w4.jpg","/w5.jpg","/w6.jpg",
        "/w7.jpg","/w8.jpg","/w9.jpg","/w10.jpg","/w11.jpg","/w12.jpg",
        "/w13.jpg","/w14.jpg","/w15.jpg"
      ],
      tech: "MERN Stack (MongoDB, Express.js, React.js, Node.js)",
      github: "https://github.com/sania9gadi/wellmake_engineers_MERN",
    },
  };

  const project = projects[id];
  if (!project) return <h2 className="not-found">🚧 Project not found</h2>;

  return (
    <div className="project-details">
      {/* 🔹 Top Left Info */}
      <div className="project-info">
        <h1 className="project-title">{project.title}</h1>

        {/* Agar description array hai to list bana do */}
        {Array.isArray(project.description) ? (
          <ul className="project-description">
            {project.description.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        ) : (
          <p className="project-description">{project.description}</p>
        )}

        <p className="project-tech">
          <strong>Tech Stack:</strong> {project.tech}
        </p>

        <h2 className="section-heading">⚡ Working of the Project</h2>
      </div>

      {/* 🔹 Image Grid Center */}
      <div className="screenshot-gallery">
        {project.screenshots.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`${project.title} screenshot ${index + 1}`}
          />
        ))}
      </div>

      {/* 🔹 Bottom Row: Audio + GitHub */}
      <div className="bottom-row">
        {project.audio && (
          <div className="project-audio">
            <h3>🎵 Sample Audio</h3>
            <audio controls>
              <source src={project.audio} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
          </div>
        )}

        <div className="project-links">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            🔗 View on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;
