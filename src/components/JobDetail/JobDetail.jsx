import React from "react";
import "./JobDetail.css";

const JobDetail = () => {
  return (
    <div className="job-detail-page container-fluid py-5">
      <div className="container">
        <div className="row g-4">
          {/* Left Content */}
          <div className="col-lg-8">
            <div className="job-image-wrapper mb-4">
              <img
                src="https://codexconquer.com/wp-content/uploads/2023/09/video-1-img-2.jpg"
                alt="Video Editor Job"
                className="job-main-image"
              />
            </div>

            <h1 className="job-title">Video Editor</h1>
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
                <li>Edit raw footage into polished, broadcast-ready videos</li>
                <li>Add motion graphics, transitions, and visual effects</li>
                <li>Collaborate with the creative team on video concepts</li>
                <li>Ensure all video content meets brand guidelines</li>
                <li>Manage and organize media assets efficiently</li>
              </ul>
            </div>

            <div className="job-section">
              <h4 className="section-heading">Requirements</h4>
              <ul className="job-list">
                <li>2–4 years of professional video editing experience</li>
                <li>Proficiency in Adobe Premiere Pro, After Effects, or DaVinci Resolve</li>
                <li>Strong portfolio showcasing diverse video projects</li>
                <li>Excellent attention to detail and time management</li>
                <li>Ability to work remotely and meet deadlines</li>
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-lg-4">
            <div className="job-summary-card">
              <h3 className="summary-title">Job Summery</h3>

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

              <button className="apply-btn mt-4">
                APPLY NOW &nbsp;→
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
