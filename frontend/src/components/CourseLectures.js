import React from "react";
import { useParams } from "react-router-dom";

function CourseLectures() {
  const { courseName } = useParams();

  // dummy lectures - you can replace with real data
  const lecturesData = {
    "C Programming": ["Intro to C", "Variables & Data Types", "Loops in C", "Functions in C"],
    "C++": ["Intro to C++", "OOP Basics", "Inheritance", "Polymorphism"],
    "Java": ["Java Basics", "Classes & Objects", "Exception Handling", "Collections"],
    "Python": ["Python Basics", "Data Structures", "Functions", "Modules"],
    "Linux": ["Linux Basics", "Shell Commands", "File System", "Permissions"],
  };

  const lectures = lecturesData[courseName] || ["No lectures available"];

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4">{courseName} Lectures</h2>
      <ul className="list-group">
        {lectures.map((lecture, index) => (
          <li key={index} className="list-group-item">
            📘 {lecture}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CourseLectures;