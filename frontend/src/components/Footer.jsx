
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="hv-footer">

      <div className="hv-footer-container">

        <div className="hv-footer-about">
          <Link to="/" className="hv-footer-logo">
            ♀ HerVoice
          </Link>

          <p>
            Empowering women through awareness, knowledge
            and access to reliable support information.
          </p>
        </div>

        <div className="hv-footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="hv-footer-links">
          <h3>Explore Resources</h3>
          <Link to="/resources">Women's Rights</Link>
          <Link to="/resources">Government Schemes</Link>
          <Link to="/resources">Helplines</Link>
          <Link to="/resources">Support Organizations</Link>
        </div>

      </div>

      <div className="hv-footer-bottom">
        <p>
          © {new Date().getFullYear()} HerVoice. All Rights Reserved.
        </p>
        <p>Awareness • Equality • Empowerment</p>
      </div>

    </footer>
  );
}

export default Footer;
