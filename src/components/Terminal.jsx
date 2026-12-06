import React, { useEffect, useState } from "react";

// 1. The command the terminal "types" first
const COMMAND = "node brazesh.js";

// 2. What the command prints. Edit this object to change the text.
const profile = {
  name: "Brazesh Guragain",
  role: "Full Stack Developer",
  location: "Brisbane, Queensland",
  education: "M.Tech Software Engineering",
  focus: "MERN stack & AI integration",
  lookingFor: "Junior Full Stack Developer role",
  openToWork: true,
};

// JSON.stringify turns the object into real, valid JSON text.
// split("\n") breaks it into an array of lines, e.g.
// ['{', '  "name": "Brazesh Guragain",', ..., '}']
const jsonLines = JSON.stringify(profile, null, 2).split("\n");

// Animation speed (milliseconds)
const TYPING_SPEED = 60; // per character of the command
const LINE_SPEED = 150; // per line of JSON

// One "step" = one typed character or one revealed line
const TOTAL_STEPS = COMMAND.length + jsonLines.length;

// If the visitor turned on "reduce motion" in their OS, skip the animation
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// Adds colours to one JSON line, like VS Code does
const colorLine = (line) => {
  // "{" and "}" lines have no key/value
  if (!line.includes(": ")) {
    return <span className="tok-brace">{line}</span>;
  }

  // '  "name": "Brazesh Guragain",'  ->  key = '  "name"'  value = '"Brazesh Guragain",'
  const splitAt = line.indexOf(": ");
  const key = line.slice(0, splitAt);
  let value = line.slice(splitAt + 2);

  // take the trailing comma off so it can be grey
  const hasComma = value.endsWith(",");
  if (hasComma) value = value.slice(0, -1);

  // text values start with a quote, true/false don't
  const valueClass = value.startsWith('"') ? "tok-string" : "tok-bool";

  return (
    <>
      <span className="tok-key">{key}</span>
      <span className="tok-punct">: </span>
      <span className={valueClass}>{value}</span>
      {hasComma && <span className="tok-punct">,</span>}
    </>
  );
};

export const Terminal = () => {
  // step counts up from 0 to TOTAL_STEPS, which drives the whole animation
  const [step, setStep] = useState(reduceMotion ? TOTAL_STEPS : 0);

  useEffect(() => {
    if (step >= TOTAL_STEPS) return; // animation finished

    // typing the command is faster than revealing lines
    const delay = step < COMMAND.length ? TYPING_SPEED : LINE_SPEED;
    const timer = setTimeout(() => setStep(step + 1), delay);

    // clean up the timer if the component disappears
    return () => clearTimeout(timer);
  }, [step]);

  const typedCommand = COMMAND.slice(0, step);
  const commandDone = step >= COMMAND.length;
  const linesShown = step - COMMAND.length;
  const finished = step >= TOTAL_STEPS;

  return (
    <div className="terminal">
      {/* top bar with the 3 window dots and the file name */}
      <div className="terminal-bar">
        <div className="icon">
          <div className="dot r"></div>
          <div className="dot y"></div>
          <div className="dot g"></div>
        </div>
        <div className="file-name">brazesh.js</div>
      </div>

      <pre className="terminal-body">
        {/* line 1: the command being typed */}
        <div>
          <span className="tok-prompt">$ </span>
          {typedCommand}
          {!commandDone && <span className="t-cursor"></span>}
        </div>

        {/* the JSON lines. All lines are always there (so the box never
            changes size); lines not reached yet are just invisible. */}
        {jsonLines.map((line, index) => (
          <div key={index} className={index < linesShown ? "" : "line-hidden"}>
            {colorLine(line)}
          </div>
        ))}

        {/* last line: empty prompt with a blinking cursor */}
        <div className={finished ? "" : "line-hidden"}>
          <span className="tok-prompt">$ </span>
          <span className="t-cursor"></span>
        </div>
      </pre>
    </div>
  );
};
