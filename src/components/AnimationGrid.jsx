// src/components/AnimationGrid.jsx
import React from "react";
import AnimationCard from "./AnimationCard";
import "../styles/AnimationGrid.css";

const AnimationGrid = ({ animations, onSelect }) => {
    return (
        <div className="animation-grid">
            {animations.map(anim => (
                <AnimationCard key={anim.id} animation={anim} onSelect={onSelect} />
            ))}
        </div>
    );
};

export default AnimationGrid;
