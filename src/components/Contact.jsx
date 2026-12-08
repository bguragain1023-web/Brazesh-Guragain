import React, { useState } from "react";
import { Title } from "./Title";

const EMAIL = "b.guragain1023@gmail.com";

export const Contact = () => {
  // true for 1.5 seconds after the Copy button is clicked
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      // put the email address on the visitor's clipboard
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      // after 1.5 seconds, change the button back to "Copy"
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // some browsers block the clipboard; the email is still visible to copy by hand
    }
  };

  return (
    <div className="contact-me mt-5" id="contact">
      <Title title="Contact Me" />

      <section className="contact-card container">
        <span className="contact-status">Available for work</span>

        <h2 className="contact-heading">
          Let's build <em>something great</em>
        </h2>

        <p className="contact-text">
          I'm open to junior full stack roles in Brisbane. The fastest way to
          reach me is email.
        </p>

        <div className="email-box">
          {EMAIL}
          <button className="copy-btn" onClick={copyEmail}>
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <div className="contact-buttons">
          <a className="contact-btn primary" href={`mailto:${EMAIL}`}>
            <i className="fa-solid fa-envelope"></i> Email me
          </a>
          <a
            className="contact-btn"
            href="https://www.linkedin.com/in/brazesh-guragain-32a6661b0/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-linkedin"></i> LinkedIn
          </a>
          <a
            className="contact-btn"
            href="https://github.com/bguragain1023-web"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-github"></i> GitHub
          </a>
          <a className="contact-btn" href="Resumev1.pdf" download>
            <i className="fa-solid fa-download"></i> Resume
          </a>
        </div>
      </section>
    </div>
  );
};
