import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const location = useLocation();

  // Agar "/" par hai to scroll links use honge, warna direct route
  const isHomePage = location.pathname === "/";

  return (
    <header className="header">
      <div className="container">

        {/* Logo */}
        <div className="logo">
          <img 
            src="/profile.jpg"   // ✅ public folder me image
            alt="Sania Gadi" 
            className="logo-img"
          />
          <h1>Sania Gadi</h1>
        </div>

        {/* Navbar */}
        <nav className="navbar">
          {isHomePage ? (
            <>
              <a href="#home">Home</a>
              <a href="#qualification">Qualifications</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#certifications">Certifications</a>
              <a href="#contact">Contact</a>
            </>
          ) : (
            <>
              <Link to="/">Home</Link>
              <Link to="/qualification">About</Link>
              <Link to="/skills">Skills</Link>
              <Link to="/projects">Projects</Link>
              <Link to="/certifications">Certifications</Link>
              <Link to="/contact">Contact</Link>
            </>
          )}
        </nav>

        {/* Resume Button */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="resume-btn"
        >
          Download Resume
        </a>
      </div>
    </header>
  );
}
