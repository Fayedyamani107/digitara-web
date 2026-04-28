import React from 'react';
import { Link } from 'react-router-dom';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      {/* TopNavBar */}
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo" style={{ textDecoration: 'none' }}>DIGITARA</Link>
          <div className="nav-links">
            <Link to="/about" className="active">ABOUT US</Link>
            <Link to="/services">SERVICES</Link>
            <Link to="/team">OUR TEAM</Link>
            <Link to="/contact">CONTACT</Link>
          </div>
          <Link to="/contact" className="nav-btn" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            GET STARTED
          </Link>
          <button className="mobile-menu-btn">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>

      <main className="main-content">
        {/* Cosmic Dust Background */}
        <div className="cosmic-mask"></div>

        <div className="content-container">
          {/* Hero / Filosofi */}
          <section className="hero-section">
            <div className="hero-glow"></div>
            <div className="hero-grid">
              <div>
                <p className="section-label">Filosofi Kami</p>
                <h1 className="hero-title">
                  Digital meets <span className="text-gradient">Tara</span>.
                </h1>
                <p className="hero-desc">
                  DIGITARA adalah perpaduan antara dunia digital yang presisi dan 'tara'—bintang atau cahaya. Kami hadir untuk menerangi jalan transformasi bisnis Anda di era digital dengan solusi yang tajam dan terukur.
                </p>
              </div>
              <div className="hero-visual">
                <div className="visual-circle">
                  <div className="visual-gradient"></div>
                  <span
                    className="material-symbols-outlined visual-icon"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                  >
                    stars
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Sejarah & Visi */}
          <section className="history-vision-section">
            {/* Sejarah Card */}
            <div className="card">
              <div className="card-accent"></div>
              <p className="section-label">Sejarah</p>
              <h2 className="card-title">Lahirnya Bintang Baru</h2>
              <p className="card-text">
                Resmi berdiri pada <span className="text-highlight">15 April 2026</span>, DIGITARA memulai perjalanannya dengan sebuah komitmen kuat untuk menjembatani kesenjangan antara teknologi mutakhir dan kebutuhan bisnis praktis.
              </p>
            </div>

            {/* Visi Card */}
            <div className="card">
              <div className="card-accent"></div>
              <p className="section-label">Visi</p>
              <h2 className="card-title">Arah Navigasi</h2>
              <p className="card-text quote-text">
                "Menjadi mitra transformasi digital terdepan."
              </p>
            </div>
          </section>

          {/* Misi Bento Grid */}
          <section>
            <div className="missions-header">
              <p className="section-label">Misi</p>
              <h2 className="missions-title">Pilar Transformasi</h2>
            </div>
            <div className="missions-grid">
              {/* Misi Item 1 */}
              <div className="mission-card">
                <div className="mission-icon-wrapper">
                  <span className="material-symbols-outlined mission-icon">hub</span>
                </div>
                <h3 className="mission-title">Solusi berdampak nyata</h3>
                <p className="mission-text">Menghadirkan arsitektur digital yang memberikan hasil terukur bagi ekosistem bisnis.</p>
              </div>

              {/* Misi Item 2 */}
              <div className="mission-card">
                <div className="mission-icon-wrapper">
                  <span className="material-symbols-outlined mission-icon">trending_up</span>
                </div>
                <h3 className="mission-title">Membantu bisnis berkembang</h3>
                <p className="mission-text">Mendorong skala pertumbuhan melalui strategi teknologi yang adaptif dan visioner.</p>
              </div>

              {/* Misi Item 3 */}
              <div className="mission-card">
                <div className="mission-icon-wrapper">
                  <span className="material-symbols-outlined mission-icon">bolt</span>
                </div>
                <h3 className="mission-title">Layanan cepat &amp; terpercaya</h3>
                <p className="mission-text">Eksekusi presisi dengan standar reliabilitas tinggi untuk setiap implementasi sistem.</p>
              </div>

              {/* Misi Item 4 */}
              <div className="mission-card">
                <div className="mission-icon-wrapper">
                  <span className="material-symbols-outlined mission-icon">lightbulb</span>
                </div>
                <h3 className="mission-title">Inovasi berkelanjutan</h3>
                <p className="mission-text">Eksplorasi tanpa henti pada batas teknologi untuk menjaga relevansi di masa depan.</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            DIGITARA
          </div>
          <div className="footer-copy">
            © 2024 DIGITARA celestial transformation. all rights reserved.
          </div>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookies">Cookie Settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;
