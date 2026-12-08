import React from "react";

export const Card = ({ image, title, desc, tools, github, goLive, index }) => {
  return (
    <>
      <div className="project-card row ">
        <div className="card-image">
          <img src={image} alt={title} />
        </div>
        <div className="card-info ">
          <span className="card-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          {/* use the styled title if the project has one, otherwise the plain title */}
          <h3 className="card-title">{title}</h3>
          <p className="card-desc">{desc}</p>
          <div className="card-tags">
            {tools.map((tool) => (
              <span className="card-tag" key={tool}>
                {tool}
              </span>
            ))}
          </div>
          <div className="card-links">
            <a href={goLive} target="_blank" className="card-link live">
              Live Demo ↗
            </a>
            <a href={github} target="_blank" className="card-link github">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
