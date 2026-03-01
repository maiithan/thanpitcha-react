import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page">
      <h1 style={{ fontSize: "120px" }}>404</h1>
      <p style={{ fontSize: "20px" }}>Oops! Page Not Found</p>
      <Link to="/">
        <button>Back to Home</button>
      </Link>
    </div>
  );
}