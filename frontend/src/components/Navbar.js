import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";
import { BsPersonCircle } from "react-icons/bs";
import logo from "../Assets/Css/Images/logo3.jpeg";

function Navbar({ onLoginClick, isLoggedIn, onLogout, userData }) {
  const [showCourses, setShowCourses] = useState(false);
  const [activeCategory, setActiveCategory] = useState("CO");
  const [scrolled, setScrolled] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const profileRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowUserDropdown(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const courseData = {
    CO: [...Array(5)].map((_, i) => ({
      name: `Sem ${i + 1}`,
      icon: "💻",
      goal: "CO",
      semester: i + 1,
    })),
    EJ: [...Array(5)].map((_, i) => ({
      name: `Sem ${i + 1}`,
      icon: "📱",
      goal: "EJ",
      semester: i + 1,
    })),
    AI: [...Array(5)].map((_, i) => ({
      name: `Sem ${i + 1}`,
      icon: "🤖",
      goal: "AI",
      semester: i + 1,
    })),
    ME: [...Array(5)].map((_, i) => ({
      name: `Sem ${i + 1}`,
      icon: "👨‍🔧",
      goal: "ME",
      semester: i + 1,
    })),
    MCT: [...Array(5)].map((_, i) => ({
      name: `Sem ${i + 1}`,
      icon: "⚙",
      goal: "MCT",
      semester: i + 1,
    })),
    CE: [...Array(5)].map((_, i) => ({
      name: `Sem ${i + 1}`,
      icon: "🏗",
      goal: "CE",
      semester: i + 1,
    })),
    IT: [...Array(5)].map((_, i) => ({
      name: `Sem ${i + 1}`,
      icon: "🖱️",
      goal: "IT",
      semester: i + 1,
    })),
  };

  const categories = Object.keys(courseData);

  return (
    <nav className={`navbar navbar-expand-lg custom-navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container-fluid px-4">
        {/* Logo + Brand */}
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <img src={logo} alt="Logo" className="navbar-logo" />
          <span className="ms-2 brand-name">DIPLO-DESK</span>
        </Link>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Right side menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            {/* Diploma K-Scheme Dropdown */}
            <li
              className="nav-item position-relative"
              onMouseEnter={() => setShowCourses(true)}
              onMouseLeave={() => setShowCourses(false)}
            >
              <button className="all-courses-btn">
                <span className="menu-icon">☰</span> Diploma K-Scheme
              </button>

              <div className={`mega-dropdown dropdown-left-adjust ${showCourses ? "show" : ""}`}>
                {/* Categories */}
                <div className="category-list">
                  {categories.map((cat) => (
                    <div
                      key={cat}
                      className={`category-item ${activeCategory === cat ? "active" : ""}`}
                      onClick={() => {
                        setActiveCategory(cat);
                        setShowCourses(false);
                        if (isLoggedIn) {
                          navigate(`/goal-selection/${cat}`);
                        } else {
                          onLoginClick();
                        }
                      }}
                    >
                      {cat}
                    </div>
                  ))}
                </div>

                {/* Semesters */}
                <div className="subcourse-list">
                  {courseData[activeCategory]?.map((course) => (
                    <div
                      key={course.semester}
                      className="course-item"
                      onClick={() => {
                        setShowCourses(false);
                        if (isLoggedIn) {
                          navigate(`/goal-selection/${course.goal}/semester/${course.semester}`);
                        } else {
                          onLoginClick();
                        }
                      }}
                    >
                      <span className="icon me-2">{course.icon}</span>
                      {course.name}
                    </div>
                  ))}
                </div>
              </div>
            </li>

            {/* Contact & About */}
            <li className="nav-item ms-3">
              <Link to="/contact" className="nav-link">
                Contact Us
              </Link>
            </li>
            <li className="nav-item ms-3">
              <Link to="/about" className="nav-link">
                About Us
              </Link>
            </li>

            {/* Login / Profile */}
            {!isLoggedIn ? (
              <li className="nav-item ms-3">
                <button className="btn btn-primary login-btn" onClick={onLoginClick}>
                  Login/Register
                </button>
              </li>
            ) : (
              <li className="nav-item dropdown ms-3" ref={profileRef}>
                <div
                  className="d-flex align-items-center cursor-pointer"
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                >
                  <BsPersonCircle size={34} color="#333" />
                </div>
                {showUserDropdown && (
                  <div
                    className="dropdown-menu dropdown-menu-end show p-3 shadow"
                    style={{ minWidth: "240px", borderRadius: "10px", right: 0 }}
                  >
                    <div className="mb-2 text-center">
                      <BsPersonCircle size={50} color="#555" />
                      <div className="mt-2">
                        <strong>{userData?.name || "User"}</strong>
                      </div>
                      {userData?.email && <div className="text-muted small">{userData.email}</div>}
                      {userData?.mobile && <div className="text-muted small">{userData.mobile}</div>}
                    </div>
                    <hr />
                    <button className="btn btn-danger btn-sm w-100 mt-2" onClick={onLogout}>
                      Logout
                    </button>
                  </div>
                )}
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;