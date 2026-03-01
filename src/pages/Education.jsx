import React from "react";

export default function Education() {
  const schools = [
    { level: "Kindergarten", year: "2007 - 2009", link: "#" },
    { level: "Primary School", year: "2010 - 2015", link: "#" },
    { level: "Secondary School", year: "2016 - 2018", link: "#" },
    { level: "High School", year: "2019 - 2021", link: "#" },
    { level: "University", year: "2022 - Present", link: "#" },
  ];

  return (
    <div className="page">
      <h1>Education</h1>

      <div className="timeline">
        {schools.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <h2>{item.level}</h2>
              <span className="year">{item.year}</span>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="school-link"
              >
                Official Website →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}