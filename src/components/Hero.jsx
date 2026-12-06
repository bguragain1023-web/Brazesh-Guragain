import React from "react";
import myPic from "../assets/me.png";
import { Terminal } from "./Terminal";

export const Hero = () => {
  return (
    <section className="hero mt-5" id="hero">
      {/* Block 1: name and title (same content, moved to the top) */}
      <div className="info hero-name">
        <div className="fira-code-namefont greet">Hi I'm </div>
        <div className="full-name">
          <span className="fira-code-namefont"> Brazesh </span>
          <span className="fira-code-namefont ">Guragain</span>
        </div>
        <span className="job-title typing ">Full Stack Developer</span>
      </div>

      {/* Block 2: photo and terminal side by side */}
      <div className="hero-media">
        {/* your photo (same as before) */}
        <div className="image-div d-flex justify-content-center align-items-center ">
          <img className="top-img " src={myPic} alt="" />
        </div>

      {/* your terminal, now its own component in Terminal.jsx */}
      <Terminal />
      </div>

      {/* Block 3: intro and buttons (same content, moved to the bottom) */}
      <div className="hero-intro">
        <p className="desc">
          I build fast, high-performance web applications end-to-end—with 10+
          projects shipped including AI integration, real-time data apps, and
          custom React tools. Full-stack ready with Node.js, Express, MongoDB,
          and REST APIs—now pushing deeper into AI, turning caffeine and
          curiosity into products that are actually intelligent.
        </p>

        <div className="btn-section">
          <a href="#contact">Get In Touch </a>
          <a href="Resumev1.pdf" download>
            <i className="fa-solid fa-download"></i>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};
