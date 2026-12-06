import React from "react";

export const Banner = () => {
  return (
    <>
      <div className="banner  p-4 ">
        <div className="banner-boxes d-flex justify-content-between  ">
          <div className="banner-box d-flex justify-content-center align-items-center flex-column">
            <span className="banner-top">10+ </span>
            <span className="banner-mid">Live Projects</span>
            <span className="banner-last">Top 5 featured below</span>
          </div>

          <div className="banner-box d-flex justify-content-center align-items-center flex-column">
            <span className="banner-top">3 </span>
            <span className="banner-mid">AI Apps</span>
            <span className="banner-last">
              Chatbot, model comparison & finance tips
            </span>
          </div>
          <div className="banner-box d-flex justify-content-center align-items-center flex-column">
            <span className="banner-top">3+ Years</span>
            <span className="banner-mid">Support & Retail</span>
            <span className="banner-last">Real users, real pressure</span>
          </div>
          <div className="banner-box d-flex justify-content-center align-items-center flex-column">
            <span className="banner-top">M.TECH</span>
            <span className="banner-mid">Software Engineering</span>
            <span className="banner-last">Federation University</span>
          </div>
        </div>
      </div>
    </>
  );
};
