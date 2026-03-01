import React from "react";  
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import StudentInfo from "./pages/StudentInfo";
import Education from "./pages/Education";
import Activity from "./pages/Activity";
import NotFound from "./pages/NotFound";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      <nav className="navbar">
        <h2 className="logo">Saimai Portfolio</h2>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/student">Student Info</Link>
          <Link to="/education">Education</Link>
          <Link to="/activity">Activity</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student" element={<StudentInfo />} />
        <Route path="/education" element={<Education />} />
        <Route path="/activity" element={<Activity />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}