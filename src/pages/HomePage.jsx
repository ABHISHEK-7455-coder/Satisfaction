// src/pages/HomePage.jsx
import React, { useState } from "react";
import { animations } from "../data/animations";
import AnimationDisplay from "../components/AnimationDisplay";
import AnimationGrid from "../components/AnimationGrid";

const HomePage = () => {
  const [selectedAnimation, setSelectedAnimation] = useState(null);

  return (
    <div style={{ padding: "var(--spacing-md)" }}>
      {/* Animation Grid */}
      <AnimationGrid animations={animations} onSelect={setSelectedAnimation} />

      {/* Animation Display Area */}
      <AnimationDisplay animation={selectedAnimation} />
    </div>
  );
};

export default HomePage;
