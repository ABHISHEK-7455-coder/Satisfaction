// src/pages/AboutPage.jsx
import React from "react";

const AboutPage = () => {
  return (
    <div style={{ padding: "var(--spacing-lg)", textAlign: "center" }}>
      <h2>About This App</h2>
      <p>
        This is an Oddly Satisfying Animation Generator built with React. 
        You can select different animations from the gallery and watch them run in real-time.
      </p>
      <p>
        Future features include animation customization, advanced effects, and downloadable animations.
      </p>
    </div>
  );
};

export default AboutPage;
