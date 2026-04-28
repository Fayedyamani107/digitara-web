import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Ambient Background Effects */}
      <div className="home-ambient-bg">
        <div className="home-gradient-bg"></div>
        <div className="home-glow-tr"></div>
        <div className="home-glow-bl"></div>
        <div className="home-particle-bg"></div>
      </div>

      {/* TopNavBar */}
      <nav className="navbar">
        <div className="nav-container">
          {/* Brand */}
          <Link className="nav-logo" to="/">
            DIGITARA
          </Link>

          {/* Desktop Navigation */}
          <div className="nav-desktop-menu">
            {/* Navigation Links */}
            <div className="nav-links">
              <Link className="nav-link" to="/about">
                ABOUT US
              </Link>
              <Link className="nav-link" to="/services">
                SERVICES
              </Link>
              <Link className="nav-link" to="/team">
                OUR TEAM
              </Link>
              <Link className="nav-link" to="/contact">
                CONTACT
              </Link>
            </div>

            {/* Trailing Action */}
            <Link to="/contact" className="nav-btn" style={{ textDecoration: 'none' }}>
              GET STARTED
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="mobile-menu-btn">
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="hero-main">
        {/* Central Visual Element (Cosmic Beam/Star) */}
        <div className="hero-visual">
          <div className="hero-beam-1"></div>
          <div className="hero-beam-2"></div>
          <div className="hero-star-core"></div>
        </div>

        <div className="hero-container">
          {/* Content Asymmetry: Offset to left */}
          <div className="hero-content-wrapper">
            {/* Decorative Layering behind text */}
            <div className="hero-text-bg-glow"></div>

            <div className="hero-text-block">
              <h1 className="hero-title">
                Menjadi petunjuk bagi <span className="hero-title-highlight">transformasi digital</span> bisnis anda
              </h1>
              <p className="hero-subtitle">
                Selamat datang di DIGITARA: Mitra Tepercaya untuk Masa Depan Digital Anda.
              </p>
            </div>

            <div className="hero-actions">
              <Link to="/contact" className="btn-primary group" style={{textDecoration: 'none'}}>
                MULAI TRANSFORMASI
                <span className="material-symbols-outlined icon">arrow_forward</span>
              </Link>
              <Link to="/about" className="btn-secondary group" style={{textDecoration: 'none'}}>
                <span className="material-symbols-outlined icon">play_circle</span>
                PELAJARI LEBIH LANJUT
              </Link>
            </div>

            {/* Instrumentation/Metadata tags */}
            <div className="hero-tags">
              <div className="hero-tag">
                <div className="tag-dot"></div>
                DATA-DRIVEN PRECISION
              </div>
              <div className="hero-tag">
                <span className="material-symbols-outlined tag-icon">public</span>
                INFINITE SCALE
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
