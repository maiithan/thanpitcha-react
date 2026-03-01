import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">
      <h1 style={{ fontSize: "60px" }}>Welcome to My Portfolio</h1>
      <p style={{ fontSize: "20px", opacity: "0.8" }}>
        Computer Education Student | Technology Enthusiast | Creative Mind
      </p>

      <Link to="/student">
        <button>Explore More</button>
      </Link>
    </div>
  );
}