import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

const Services = () => {
  return (
    <div className="services-page">
      {/* TopNavBar */}
      <nav className="navbar">
        <div className="nav-container">
          <Link className="nav-logo" to="/">
            DIGITARA
          </Link>
          <div className="nav-links">
            <Link to="/about">ABOUT US</Link>
            <Link to="/services" className="active">SERVICES</Link>
            <Link to="/team">OUR TEAM</Link>
            <Link to="/contact">CONTACT</Link>
          </div>
          <Link to="/contact" className="nav-btn" style={{ textDecoration: 'none' }}>
            GET STARTED
            <span aria-hidden="true" className="material-symbols-outlined">arrow_forward</span>
          </Link>
          <button className="mobile-menu-btn">
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="services-main">
        {/* Cosmic Particle Mask (Decorative) */}
        <div className="services-particle-mask"></div>

        {/* Header */}
        <div className="services-header">
          <span className="services-label">Our Expertise</span>
          <h1 className="services-title">
            Architecting the <span className="title-highlight">Future</span>
          </h1>
          <p className="services-subtitle">
            We engineer scalable digital ecosystems. Precision meets infinite possibility through our core service offerings.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-container">
          <div className="services-grid">
            {/* Card 1: Software Development */}
            <div className="service-card card-1">
              <div className="card-icon-wrapper">
                <div className="card-icon-glow"></div>
                <span aria-hidden="true" className="material-symbols-outlined card-icon">code</span>
              </div>
              <h3 className="card-title">Software Development</h3>
              <p className="card-text">
                Precision-engineered applications built for scale. We translate complex business logic into elegant, performant code architectures.
              </p>
              <a className="card-link" href="#">
                Explore Capability
                <span aria-hidden="true" className="material-symbols-outlined card-link-icon">arrow_outward</span>
              </a>
            </div>

            {/* Card 2: Digital Transformation */}
            <div className="service-card card-2">
              <div className="card-icon-wrapper">
                <div className="card-icon-glow"></div>
                <span aria-hidden="true" className="material-symbols-outlined card-icon">hub</span>
              </div>
              <h3 className="card-title">Digital Transformation</h3>
              <p className="card-text">
                Modernize legacy systems and integrate cutting-edge workflows. We guide organizations through fundamental technological shifts.
              </p>
              <a className="card-link" href="#">
                Explore Capability
                <span aria-hidden="true" className="material-symbols-outlined card-link-icon">arrow_outward</span>
              </a>
            </div>

            {/* Card 3: IT Consulting */}
            <div className="service-card card-3">
              <div className="card-icon-wrapper">
                <div className="card-icon-glow"></div>
                <span aria-hidden="true" className="material-symbols-outlined card-icon">psychology</span>
              </div>
              <h3 className="card-title">IT Consulting</h3>
              <p className="card-text">
                Strategic guidance for the digital age. We align technology infrastructure with long-term business objectives.
              </p>
              <a className="card-link" href="#">
                Explore Capability
                <span aria-hidden="true" className="material-symbols-outlined card-link-icon">arrow_outward</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            DIGITARA
          </div>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookies">Cookie Settings</a>
          </div>
          <div className="footer-copy">
            © 2024 DIGITARA celestial transformation. all rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Services;
