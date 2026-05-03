import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="custom-footer">
      <p>
        © 2025 Knowledge Orbit.{" "}
        <Link to="/terms" className="footer-link">
          Terms & Conditions
        </Link>
      </p>
    </footer>
  );
}

export default Footer;