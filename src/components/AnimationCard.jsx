// src/components/AnimationCard.jsx
import React from "react";

const AnimationCard = ({ animation, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(animation)}
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        margin: "10px",
        cursor: "pointer",
        borderRadius: "var(--radius-md)",
        textAlign: "center",
        flex: "1 0 150px"
      }}
    >
      {animation.name}
    </div>
  );
};

export default AnimationCard;
