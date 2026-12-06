import React from "react";
import { Title } from "./Title";

export const Skills = () => {
  return (
    <>
      <div className=" pt-5 mt-5" id="skills">
        <Title title="Skills" />
      </div>
      <div className="skill-wrapper container d-flex mt-2 align-items-center">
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
                  <i className="fa-brands fa-bootstrap text-primary"></i>{" "}
                  Bootstrap
                </span>
              </div>
            </div>

            <div className="skill-box  ">
              <div className="skill-title">BACKEND</div>
              <div className="skill-items d-flex  align-items-center gap-3">
                <span className="skill-item">
                  <i className="fa-brands fa-node text-warning"></i> Node
                </span>
                <span className="skill-item">
                  {" "}
                  <i className="fa-solid fa-server text-light"></i>express
                </span>
                <span className="skill-item">
                  <i className="fa-brands fa-mdb text-info"></i> MONGO DB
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
                  <i className="fa-brands fa-openai"></i> OPEN AI
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-brain text-purple"></i>ANTHROPIC API
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-wand-magic-sparkles text-info"></i>
                  Prompt Engineering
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
                  <i className="fa-brands fa-github"></i> Github
                </span>
                <span className="skill-item">
                  <i className="fa-solid fa-triangle-exclamation text-light"></i>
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
