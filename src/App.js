import React from "react";
import "./App.css";
import Header from "./components/Header";
import Home from "./pages/Home";
import Qualification from "./pages/Qualification";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Certifications from "./pages/Certifications";
import Contact from "./components/Contact";
import ProjectDetails from "./components/ProjectDetails";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="App">
        <Header />

        <Routes>
          {/* 👇 Full portfolio (scrollable) */}
          <Route
            path="/"
            element={
              <div className="main-content">
                <section id="home"><Home /></section>
                <section id="qualification"><Qualification /></section>
                <section id="skills"><Skills /></section>
                <section id="projects"><Projects /></section>
                <section id="certifications"><Certifications /></section>
                <section id="contact"><Contact /></section>
              </div>
            }
          />

          {/* 👇 Individual pages */}
          <Route path="/qualification" element={<Qualification />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/contact" element={<Contact />} />

          {/* 👇 Dynamic project details */}
          <Route path="/projects/:id" element={<ProjectDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
