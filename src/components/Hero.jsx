import React from "react";
import myPic from "../assets/me.png";
import { Terminal } from "./Terminal";

export const Hero = () => {
  return (
    <section className="hero" id="hero">
      {/* Left column: name, title, bio and buttons */}
      <div className="info hero-text">
        <div className="fira-code-namefont greet">Hi I'm </div>
        <div className="full-name">
          <span className="fira-code-namefont"> Brazesh </span>
          <span className="fira-code-namefont ">Guragain</span>
        </div>
        <span className="job-title typing ">Full Stack Developer</span>

        <p className="desc">
          I build full-stack web apps with React, TypeScript, Node.js and
          MongoDB, and I'm focused on bringing AI into real products, from RAG
          chatbots to model comparison tools.
        </p>

        <div className="btn-section">
          <a href="#contact">Get In Touch </a>
          <a href="Resumev1.pdf" download>
            <i className="fa-solid fa-download"></i>
            Download Resume
          </a>
        </div>
      </div>

      {/* Right column: you "holding" the terminal.
          The photo sits behind, the terminal overlaps it (done in App.css). */}
      <div className="hero-visual">
        <img className="hero-photo" src={myPic} alt="Brazesh Guragain" />
        <Terminal />
      </div>
    </section>
  );
};
