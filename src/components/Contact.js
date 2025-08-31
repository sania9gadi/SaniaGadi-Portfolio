import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <footer className="contact-section" id="contact">
      <div className="contact-container">
        
        {/* Left Info Only */}
        <div className="contact-info">
          <h2>🤖 Let’s Connect</h2>
          <p>
            Whether you have a project in mind, want to collaborate, 
            or simply say hi, I’d love to hear from you!
          </p>
          <ul>
            <li>📧 <strong>Email:</strong> <a href="mailto:saniagadi9@gmail.com">saniagadi9@gmail.com</a></li>
            <li>📱 <strong>Phone:</strong> <a href="tel:+919667030024">+91 9667030024</a></li>
            <li>📍 <strong>Location:</strong> North Delhi, India</li>
          </ul>

          {/* Socials */}
          <div className="contact-socials">
            <a href="https://github.com/sania9gadi" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/sania-gadi-923703242?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app " target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
     
    </footer>
  );
}
