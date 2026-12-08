import React from "react";
import timeImage from "../assets/timetracker.png";
// import contactList from "../assets/c-list.JPG";
import aiprompt from "../assets/aiprompt.png";
// import port from "../assets/portfolio.png";
// import weather from "../assets/weather.JPG";
// import cine from "../assets/cine.png";
import aussie from "../assets/Aussie.png";
import capitalView from "../assets/dashboard.png";
import roster from "../assets/admin-dashboard.png";

import { Title } from "./Title";
import { Card } from "./Card";

export const Projects = () => {
  const projects = [
    {
      image: roster,
      title: "RosterView",
      desc: "A TypeScript rostering app for support work teams, inspired by my time as a support worker. Manage shifts, request swaps and leave, and give admins, coordinators, team leaders and workers the right level of access, so everyone knows who's supporting whom, and when.",
      tools: ["React ", "Typescript", "Express", "node.js", "mongodb"],
      github: "https://github.com/bguragain1023-web/RosterView-backend",
      goLive: "https://rosterview-frontend.vercel.app/",
    },

    {
      image: aussie,
      title: "AussIe In Worldcup2026",

      desc: "An AI-powered RAG (Retrieval-Augmented Generation) chatbot about the Australian Socceroos at the 2026 FIFA World Cup. Ask anything about the squad, fixtures, history, tactics, and opponents — and get accurate, context-aware answers powered by real data.",
      tools: [
        "React ",
        "Node.js",
        "Claude API",
        "OpenAI API",
        "mongodb",
        "lanceDB",
      ],
      github: "https://github.com/bguragain1023-web/aussie-in-worldcup",
      goLive: "https://aussie-in-worldcup.vercel.app/",
    },
    {
      image: capitalView,
      title: "Capital View",
      desc: "A full stack personal finance tracker. Log in, add transactions and see your income, expenses and balance in interactive charts. Pick 6 or 12 months to forecast your balance from your average spending, and get AI suggestions on where to spend less, like groceries or shopping, and how to save more.",
      tools: [
        "React",
        "Recharts",
        "Node.js",
        "Express",
        "MongoDB",
        "Claude API",
      ],
      github: "https://github.com/bguragain1023-web/CapitalView-Backend",
      goLive: "https://capital-view-frontend.vercel.app",
    },

    {
      image: timeImage,
      title: "Time Tracker",
      desc: "A full stack time-tracking app built with React, Node.js, Express and MongoDB. Users add tasks and hours, move them between an entry list and a bad list, and identify where their time is actually going — with bulk selection, real-time updates and data persisted to the cloud.",
      tools: ["React ", "express", "node.js", "mongodb"],
      github: "https://github.com/bguragain1023-web/Time-Tracker-API",
      goLive: "https://time-tracker-api-l6bn.onrender.com/",
    },

    {
      image: aiprompt,
      title: "AI Prompt Diff",
      desc: " One prompt. Two AI models. Side-by-side comparison with metrics, key differences and session history. Built to understand how Claude and GPT respond differently to the same input.",
      tools: ["React ", "CSS", "openAI API", "claude API"],
      github: "https://github.com/bguragain1023-web/AI-Prompt-Diff",
      goLive: "https://ai-prompt-diff.vercel.app/",
    },
  ];
  return (
    <>
      <section className="mt-5 pt-5" id="projects">
        <Title title="Featured projects" />

        <div className=" container mt-3">
          <div className="container">
            {projects.map((project, index) => (
              <div className="col" key={index}>
                <Card key={index} {...project} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
