import React from "react";
import { Title } from "./Title";
import soccer from "../assets/soccerPlay.png";

export const About = () => {
  return (
    <div className="about-container mt-5 " id="about">
      <Title title="About me" />

      <div className="bio d-flex flex-column-reverse flex-md-row container gap-3">
        <div className="left-side text-white pt-5">
          <p>
            I've wanted to be a programmer for as long as I can remember. That's
            why I studied a Bachelor of Computer Applications, and then a Master
            of Technology in Software Engineering at Federation University.
          </p>
          <p>
            Then life got in the way. Between COVID and the long road to
            permanent residency, I spent the next few years in support work and
            retail. It wasn't the plan, but it taught me things I bring to every
            project: staying calm under pressure, explaining things clearly and
            building for real people.
          </p>
          <p>
            Now I'm an Australian permanent resident and back to what I always
            wanted to do. I'm currently finishing a full stack bootcamp,
            building MERN apps from end to end and bringing AI into them.
          </p>
          <p>
            I'm looking for a junior full stack role in Brisbane, in a team
            where I can keep learning and ship real things.
          </p>

          <div className="hobbies d-flex flex-wrap gap-4">
            <span className="hobbies-icon">
              <i className="fa-solid fa-futbol"></i>
              Playing soccer
            </span>
            <span className="hobbies-icon">
              <i className="fa-solid fa-tv"></i>
              Watching soccer
            </span>
            <span className="hobbies-icon">
              <i className="fa-solid fa-person-swimming"></i>
              Swimming
            </span>
          </div>
        </div>

        <div className="right-side d-flex justify-content-center align-items-center text-center ">
          <div className="image-box">
            <img src={soccer} alt="Brazesh playing soccer" />
          </div>
        </div>
      </div>
    </div>
  );
};
