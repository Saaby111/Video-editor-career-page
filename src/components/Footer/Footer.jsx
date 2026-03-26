// Footer.jsx
import React from 'react';

import './Footer.css';
import { NavLink } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <div className="footer-container">
        {/* Column 1 - Logo and Description */}
        <div>
          <div className="footer-logo">CodeXConquer</div>
          <p className="footer-desc">
           Innovation meets strategy, and technology empowers businesses. We are a trusted technology solutions provider, committed to delivering exceptional services.
          </p>
        </div>

        {/* Column 2 - SERVICES */}
        <div>
          <div className="footer-title">SERVICES</div>
          <div className="footer-links">
            <a href="#">Digital Marketing</a>
            <a href="#">Web Development</a>
            <a href="#">App Development</a>
            <a href="#">UI/UX Design</a>
            <a href="#">Online Courses</a>
          </div>
        </div>

        {/* Column 3 - QUICK LINKS */}
        <div>
          <div className="footer-title">QUICK LINKS</div>
          <div className="footer-links">
            <a href="#">Home</a>
            <a href="#">About us</a>
            <a href="#">Contact Us</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Privacy Policy</a>
            <a href="#">FAQs</a>
          </div>
        </div>

        {/* Column 4 - SUBSCRIBE & TRENDING SERVICES */}
        <div>
          <div className="footer-title">SUBSCRIBE</div>
          <p className="subscribe-text">
            Stay updated with the latest news, insights, and updates from CodexConquer.
          </p>

          <div className="footer-title" style={{ marginTop: '20px' }}>TRENDING SERVICES</div>

          <div className="trending">
            <NavLink to="/wordpress">
            <div className="elementor"><i className="fa-brands fa-elementor"></i></div></NavLink>
            
             <NavLink to="/html"><div className="html"><i className="fa-brands fa-html5"></i></div></NavLink>
            <NavLink to="/jss"> <div className="js"><i className="fa-brands fa-js"></i></div></NavLink>
            <NavLink to="/react"> <div className="react"><i className="fa-brands fa-react"></i></div></NavLink>
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="footer-social">
        <div className="social-links">
          <a href="#"><i className="fa-brands fa-facebook"></i> Facebook</a>
          <a href="#"><i className="fa-brands fa-twitter"></i> Twitter</a>
          <a href="#"><i className="fa-brands fa-linkedin"></i> Linkedin</a>
          <a href="#"><i className="fa-brands fa-instagram"></i> Instagram</a>
          <a href="#"><i className="fa-brands fa-youtube"></i> YouTube</a>
        </div>
      </div>

      <div className="copyright">
        © 2023-2025 CodexConquer. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;