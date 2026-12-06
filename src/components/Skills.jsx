import React, { useEffect, useRef, useState } from "react";
import { Title } from "./Title";

export const Skills = () => {
  // the box that holds all the chips
  const wrapperRef = useRef(null);
  // becomes true once the section has scrolled into view
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;

    // give every chip its position number (0, 1, 2, ...) so the CSS
    // can start each chip a little later than the one before (the wave)
    wrapper.querySelectorAll(".skill-item").forEach((chip, index) => {
      chip.style.setProperty("--i", index);
    });

    // watch for the chips scrolling into view
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlayed(true); // adds the "played" class, which starts the wave
          observer.disconnect(); // stop watching, so it only plays once
        }
      },
      { threshold: 0.3 } // start when 30% of the chips are visible
    );

    observer.observe(wrapper);

    // clean up if the component disappears
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className=" pt-5 mt-5" id="skills">
        <Title title="Skills" />
      </div>
      <div
        ref={wrapperRef}
        className={`skill-wrapper container d-flex mt-2 align-items-center ${
          played ? "played" : ""
        }`}
      >
        <div className="skill-section p-3  ">
          <div>
            <div className="skill-box gap-2  align-items-center  ">
              <div className="skill-title">FRONTEND</div>

              <div className="skill-items d-flex align-items-center gap-3">
                <span className="skill-item">
                  <i className="fa-brands fa-html5 text-primary"></i> HTML5
                </span>
                <span className="skill-item">
                  <i className="fa-brands fa-css3 text-danger"></i> CSS3
                </span>
                <span className="skill-item">
                  <i className="fa-brands fa-square-js text-warning"></i>{" "}
                  JavaScript
                </span>
                <span className="skill-item">
                  <i className="fa-brands fa-typescript text-primary"></i>
                  TypeScript
                </span>

                <span className="skill-item">
                  <i className="fa-brands fa-react text-info"></i> React
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-chart-line text-success"></i> Recharts
                </span>
                <span className="skill-item">
                  <i className="fa-brands fa-bootstrap text-primary"></i>{" "}
                  Bootstrap
                </span>
              </div>
            </div>

            <div className="skill-box  ">
              <div className="skill-title">BACKEND</div>
              <div className="skill-items d-flex  align-items-center gap-3">
                <span className="skill-item">
                  <i className="fa-brands fa-node text-warning"></i> Node.js
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-server text-light"></i> Express
                </span>
                <span className="skill-item">
                  <i className="fa-brands fa-mdb text-info"></i> MongoDB
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-leaf text-success"></i>Mongoose
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-network-wired text-warning"></i>REST
                  API
                </span>
              </div>
            </div>

            <div className="skill-box">
              <div className="skill-title">AUTHENTICATION & SECURITY</div>
              <div className="skill-items d-flex align-items-center gap-3">
                <span className="skill-item">
                  <i className="fa-solid fa-key text-warning"></i> JWT
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-lock text-danger"></i> bcrypt
                </span>
              </div>
            </div>

            <div className="skill-box ">
              <div className="skill-title">AI INTEGRATION</div>
              <div className="skill-items d-flex  align-items-center gap-3">
                <span className="skill-item">
                  <i className="fa-brands fa-openai"></i> OpenAI API
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-brain text-purple"></i> Claude API
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-wand-magic-sparkles text-info"></i>
                  Prompt Engineering
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-magnifying-glass text-warning"></i> RAG
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-database text-info"></i> LanceDB
                </span>
              </div>
            </div>
            <div className="skill-box   ">
              <div className="skill-title">TOOLS AND DEPLOYMENT</div>
              <div className="skill-items d-flex  align-items-center gap-3">
                <span className="skill-item">
                  <i className="fa-brands fa-git-alt text-danger"></i> Git
                </span>
                <span className="skill-item">
                  <i className="fa-brands fa-github"></i> GitHub
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-play fa-rotate-270 text-light"></i>
                  Vercel
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-cloud text-primary"></i>Render
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-train text-danger"></i>Railway
                </span>

                <span className="skill-item">
                  <i className="fa-solid fa-code"></i> VS Code
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
