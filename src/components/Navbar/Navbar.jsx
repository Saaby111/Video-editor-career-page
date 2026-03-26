import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import logoImage from "../../assets/images/logo.png";
import "@fortawesome/fontawesome-free/css/all.css";

const Navbar = ({ scrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState({});

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleDropdown = (menuId) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [menuId]: !prev[menuId],
    }));
  };

  return (
    <header className={`hpt-header-8-area ${scrolled ? "scrolled" : ""}`}>
      <div className="header-overlay"></div>
      <div className="container h8-container">
        <div className="hpt-header-8-content d-flex align-items-center justify-content-between">
          {/* Logo */}
          <div className="brand-logo commonlogo">
            <NavLink to="/">
              <img
                src={logoImage}
                alt="CodeXConquer"
                className="site-logo-img"
              />
            </NavLink>
          </div>

          {/* Desktop Menu */}
          <div className="hpt-header-8-main-navigation d-lg-block d-none">
            <nav className="main-navigation clearfix">
              <ul className="nav-menu">
                <li className="menu-item">
                  <NavLink
                    to="/"
                    end
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    Home
                  </NavLink>
                </li>
                <li className="menu-item">
                  <NavLink
                    to="/about"
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    About Us
                  </NavLink>
                </li>
                <li className="menu-item dropdown">
                  <NavLink
                    to="/blog-2"
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    Blog
                  </NavLink>
                  <ul className="dropdown-menu">
                    <li>
                      <NavLink to="/blog-2">Blog – 01 (Default)</NavLink>
                    </li>
                    <li>
                      <NavLink to="/10-ways-to-achieve-your-business-goal">
                        Blog Details
                      </NavLink>
                    </li>
                  </ul>
                </li>
                <li className="menu-item dropdown">
                  <NavLink to="#" className="">
                    Pages
                  </NavLink>
                  <ul className="dropdown-menu">
                    <li className="dropdown">
                      <NavLink to="/services">Services</NavLink>
                      <ul className="dropdown-menu">
                        <li>
                          <NavLink to="/web-development">
                            Web Development
                          </NavLink>
                        </li>
                      </ul>
                    </li>
                    <li className="dropdown">
                      <NavLink to="/team">Team</NavLink>
                      <ul className="dropdown-menu">
                        <li>
                          <NavLink to="/team">Team</NavLink>
                        </li>
                      </ul>
                    </li>
                    <li className="dropdown">
                      <NavLink to="/portfolio">Portfolio</NavLink>
                      <ul className="dropdown-menu">
                        <li>
                          <NavLink to="/portfolio">Portfolio</NavLink>
                        </li>
                      </ul>
                    </li>
                    <li className="dropdown">
                      <NavLink to="/career">Career</NavLink>
                      <ul className="dropdown-menu">
                        <li>
                          <NavLink to="/graphic-designer">
                            Graphic Designer Careers
                          </NavLink>
                        </li>
                        <li>
                          <NavLink to="/video-editor">
                            Video Editor Careers
                          </NavLink>
                        </li>
                        <li>
                          <NavLink to="/ui-ux-designer">
                            UI/UX Designer Careers
                          </NavLink>
                        </li>
                        <li>
                          <NavLink to="/fullstack-developer">
                            Full Stack Developer Careers
                          </NavLink>
                        </li>
                        <li>
                          <NavLink to="/wordpress-developer">
                            WordPress Developer Careers
                          </NavLink>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="menu-item">
                  <NavLink
                    to="/contactus"
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    Contact Us
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>

          {/* Action Buttons */}
          <div className="hpt-header-8-action d-flex align-items-center">
            <NavLink to="/contactus" className="h8-btn-1">
              REQUEST A QUOTE <i className="fas fa-arrow-up inclined-arrow"></i>
            </NavLink>

            {/* Mobile Menu Button */}
            <div
              className="mobile_menu_button open_mobile_menu d-lg-none d-inline-block"
              onClick={toggleMobileMenu}
            >
              <i className="fas fa-bars"></i>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`mobile_menu position-relative ${isMobileMenuOpen ? "active" : ""}`}
        >
          <div className="mobile_menu_wrap">
            <div
              className="mobile_menu_overlay open_mobile_menu"
              onClick={toggleMobileMenu}
            ></div>
            <div className="mobile_menu_content">
              <div
                className="mobile_menu_close open_mobile_menu"
                onClick={toggleMobileMenu}
              >
                <i className="fas fa-times"></i>
              </div>
              <div className="m-brand-logo">
                <NavLink to="/">
                  <span className="site-logo-text">CodeXConquer</span>
                </NavLink>
              </div>

              <div className="mobile-search-bar position-relative">
                <form>
                  <input type="text" name="s" placeholder="Search Here" />
                  <button>
                    <i className="fas fa-search"></i>
                  </button>
                </form>
              </div>

              <nav className="mobile-main-navigation clearfix">
                <ul className="mobile-nav-menu">
                  <li className="menu-item">
                    <NavLink to="/" onClick={toggleMobileMenu}>
                      Home
                    </NavLink>
                  </li>
                  <li className="menu-item">
                    <NavLink to="/about" onClick={toggleMobileMenu}>
                      About Us
                    </NavLink>
                  </li>
                  <li className="menu-item dropdown">
                    <div className="dropdown-header">
                      <NavLink to="#" onClick={() => toggleDropdown("pages")}>
                        Pages
                      </NavLink>
                      <span
                        className="dropdown-btn"
                        onClick={() => toggleDropdown("pages")}
                      >
                        <i className="fas fa-caret-right"></i>
                      </span>
                    </div>
                    <ul
                      className={`dropdown-menu ${openDropdowns["pages"] ? "show" : ""}`}
                    >
                      <li className="dropdown">
                        <div className="dropdown-header">
                          <NavLink
                            to="/services"
                            onClick={() => toggleDropdown("services")}
                          >
                            Services
                          </NavLink>
                          <span
                            className="dropdown-btn"
                            onClick={() => toggleDropdown("services")}
                          >
                            <i className="fas fa-caret-right"></i>
                          </span>
                        </div>
                        <ul
                          className={`dropdown-menu ${openDropdowns["services"] ? "show" : ""}`}
                        >
                          <li>
                            <NavLink
                              to="/web-development"
                              onClick={toggleMobileMenu}
                            >
                              Web Development
                            </NavLink>
                          </li>
                        </ul>
                      </li>
                      <li className="dropdown">
                        <div className="dropdown-header">
                          <NavLink
                            to="/career"
                            onClick={() => toggleDropdown("career")}
                          >
                            Career
                          </NavLink>
                          <span
                            className="dropdown-btn"
                            onClick={() => toggleDropdown("career")}
                          >
                            <i className="fas fa-caret-right"></i>
                          </span>
                        </div>
                        <ul
                          className={`dropdown-menu ${openDropdowns["career"] ? "show" : ""}`}
                        >
                          <li>
                            <NavLink
                              to="/graphic-designer"
                              onClick={toggleMobileMenu}
                            >
                              Graphic Designer Careers
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/video-editor"
                              onClick={toggleMobileMenu}
                            >
                              Video Editor Careers
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/ui-ux-designer"
                              onClick={toggleMobileMenu}
                            >
                              UI/UX Designer Careers
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/fullstack-developer"
                              onClick={toggleMobileMenu}
                            >
                              Full Stack Developer Careers
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/wordpress-developer"
                              onClick={toggleMobileMenu}
                            >
                              WordPress Developer Careers
                            </NavLink>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <NavLink to="/portfolio" onClick={toggleMobileMenu}>
                          Portfolio
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/team" onClick={toggleMobileMenu}>
                          Team
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          to="/terms-conditions"
                          onClick={toggleMobileMenu}
                        >
                          Terms & Conditions
                        </NavLink>
                      </li>
                    </ul>
                  </li>
                  <li className="menu-item">
                    <NavLink to="/contactus" onClick={toggleMobileMenu}>
                      Contact Us
                    </NavLink>
                  </li>
                </ul>
              </nav>

              <div className="bi-mobile-header-social text-center">
                <a href="https://www.instagram.com/codexconquer/">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://www.facebook.com/share/1AZMKNj8KF/?mibextid=wwXIfr">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="https://www.linkedin.com/company/codexconquer/">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="https://youtube.com/@codexquestmedia?si=ineexZe90bxod2pF">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
