import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Courses.css"; 

function Courses({ handleLoginClick, isLoggedIn }) {
  const courses = [
    { title: "C Programming", desc: "Learn the fundamentals of C" },
    { title: "C++", desc: "Object-Oriented Programming concepts" },
    { title: "Java", desc: "Master Java programming" },
    { title: "Python", desc: "Beginner to Advanced Python" },
    { title: "Linux", desc: "Learn Linux fundamentals" },
  ];

  const sliderRef = useRef(null);
  const navigate = useNavigate();

  const scroll = (direction) => {
    sliderRef.current.scrollBy({ 
      left: direction === "left" ? -300 : 300, 
      behavior: "smooth" 
    });
  };

  const handleExploreClick = (courseName) => {
    if (isLoggedIn) {
      navigate(`/courses/${courseName}`);
    } else {
      handleLoginClick();
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 fw-bold">Top Courses</h2>
      <div className="slider-container">
        <button className="arrow-btn left" onClick={() => scroll("left")}>
          &#8249;
        </button>

        <div className="courses-slider" ref={sliderRef}>
          {courses.map((course, i) => (
            <div className="course-card" key={i}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{course.title}</h5>
                  <p className="card-text">{course.desc}</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleExploreClick(course.title)}
                  >
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="arrow-btn right" onClick={() => scroll("right")}>
          &#8250;
        </button>
      </div>
    </div>
  );
}

export default Courses;