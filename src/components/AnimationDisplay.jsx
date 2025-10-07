// src/components/AnimationDisplay.jsx
import React from "react";

const AnimationDisplay = ({ animation }) => {
    if (!animation) return <div style={{ margin: "40px" }}>Select an animation</div>;

    let style = {};
    if (animation.type === "bounce") {
        style = { animation: "bounce 1s infinite alternate", width: 50, height: 50, background: "red", borderRadius: "50%", margin: "auto" };
    } else if (animation.type === "rotate") {
        style = { animation: "rotate 2s linear infinite", width: 50, height: 50, background: "blue", margin: "auto" };
    } else if (animation.type === "scale") {
        style = { animation: "scale 1s ease-in-out infinite alternate", width: 50, height: 50, background: "green", borderRadius: "50%", margin: "auto" };
    }

    return <div style={{ margin: "40px" }}>
        <div style={style}></div>
    </div>;
};

export default AnimationDisplay;
