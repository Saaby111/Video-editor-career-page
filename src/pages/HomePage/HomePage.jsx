import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar/Navbar";
import "./HomePage.css";
import heroBg from "../../assets/images/vd.avif";
import { FaAngleDoubleRight } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import Footer from "../../components/Footer/Footer";
import BackToTop from "../../components/BacktoTop/BackToTop";

import ctaBg from "../../assets/images/cta-bg.png";
import image1 from "../../assets/images/img1.jpg";
import image2 from "../../assets/images/img2.jpg";
import image3 from "../../assets/images/img3.jpg";
import image4 from "../../assets/images/img4.jpg";
import image5 from "../../assets/images/img5.jpg";

const HomePage = () => {
  const images = [image1, image2, image3, image4, image5];
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  return (
    <div className="homepage">
      <Navbar scrolled={scrolled} />

      {/* Hero Section */}
      <section className="elementor-section elementor-section-full_width hero-section">
        <div
          className="hero-background"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="elementor-background-overlay"></div>
        </div>
        <div className="elementor-container elementor-column-gap-no">
          <div className="elementor-column elementor-col-100">
            <div className="elementor-widget-wrap">
              <div className="bi-breadcrumbs-content headline ul-li text-center">
                <h1 className="page-heading">Video Editor Careers</h1>
                <nav className="breadcrumb-box">
                  <ul>
                    <li className="breadcrumb-item">
                      <a href="/">Home &nbsp;</a>
                    </li>
                    <FaAngleDoubleRight className="mx-2 arrow-icon" />
                    <li className="breadcrumb-item">Video Editor Careers</li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Detail Section */}
      <div className="container-fluid py-5 px-4">
        <div className="row g-4">
          {/* Left Content */}
          <div className="col-md-8">
            <div className="job-image-wrapper mb-4">
              <img
                src="https://codexconquer.com/wp-content/uploads/2023/09/video-1-img-2.jpg"
                alt="Video Editor Job"
                className="job-main-image"
              />
            </div>
            <h2 className="job-title">Video Editor</h2>
            <p className="job-description">
              CodeXConquer is looking for a creative and detail-oriented{" "}
              <strong>Video Editor</strong> who can transform raw footage into
              engaging, high-quality videos. The ideal candidate should have a
              strong sense of storytelling, visual aesthetics, and the ability
              to create content that aligns with our brand identity across
              digital platforms.
            </p>
            <div className="job-section">
              <h4 className="section-heading">Key Responsibilities</h4>
              <ul className="job-list">
                <li>
                  Edit and assemble recorded raw material into polished video
                  content
                </li>
                <li>
                  Create videos for social media, websites, marketing campaigns
                </li>
                <li>
                  Add effects, transitions, music, captions, and motion graphics
                </li>
                <li>Collaborate with the design and marketing team</li>
                <li>
                  Ensure final videos meet brand guidelines and quality
                  standards
                </li>
                <li>
                  Optimize videos for different platforms (Instagram, YouTube,
                  LinkedIn)
                </li>
                <li>
                  Manage multiple projects and meet deadlines consistently
                </li>
              </ul>
            </div>
            <div className="job-section">
              <h4 className="section-heading">Requirements</h4>
              <ul className="job-list-tick">
                <li>Basic knowledge of video editing tools</li>
                <li>Ability to edit videos for social media platforms</li>
                <li>Understanding of video formats and export settings</li>
                <li>Creative mindset with attention to details</li>
              </ul>
            </div>
            {/* Apply Now Button */}
            <div className="apply-now-wrapper">
              <button className="apply-now-btn">APPLY NOW</button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-md-4">
            <div className="job-summary-card">
              <h3 className="summary-title">Job Summary</h3>
              <div className="summary-divider" />
              <div className="summary-item">
                <span className="summary-label">Location:</span>
                <span className="summary-value">Remote</span>
              </div>
              <div className="summary-divider" />
              <div className="summary-item">
                <span className="summary-label">Job Title</span>
                <span className="summary-value">Video Editor</span>
              </div>
              <div className="summary-divider" />
              <div className="summary-item">
                <span className="summary-label">Experience:</span>
                <span className="summary-value">2 - 4 Years</span>
              </div>
              <div className="summary-divider" />
              <div className="summary-item">
                <span className="summary-label">Working Time:</span>
                <span className="summary-value">09:00 AM to 06:00 PM</span>
              </div>
              <div className="summary-divider" />
              <button className="apply-btn mt-4">APPLY NOW &nbsp;→</button>
            </div>
          </div>
        </div>
      </div>
      {/* Image Strip Section - 5 images */}
      <div className="image-strip-wrapper">
        <div className="image-strip-horizontal">
          {images.map((image, index) => (
            <div className="image-strip-horizontal-item" key={index}>
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="image-strip-horizontal-img"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <section className="elementor-section elementor-section-boxed cta-section">
        <div className="elementor-container">
          <div className="elementor-column elementor-col-100">
            <div className="cta-content">
              <div className="bi-section-title-1 headline pera-content text-left"></div>

              <div
                className="cta-section"
                style={{ backgroundImage: `url(${ctaBg})` }}
              >
                <div className="cta-overlay"></div>
                <div className="container cta-content">
                  <h1 className="cta-title">Looking for a Design Partner?</h1>
                  <button className="cta-button">
                    <span className="button-text">GET STARTED</span>
                    <span className="cta-icon">
                      <FaArrowRight />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default HomePage;
