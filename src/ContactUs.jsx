import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ContactUs.css';

const ContactUs = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const closeModal = () => {
    setIsSubmitted(false);
  };

  return (
    <div className="contact-page">
      {/* Cosmic Dust Overlay */}
      <div className="contact-cosmic-dust"></div>

      {/* TopNavBar */}
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo" style={{ textDecoration: 'none' }}>DIGITARA</Link>
          <div className="nav-links">
            <Link to="/about">ABOUT US</Link>
            <Link to="/services">SERVICES</Link>
            <Link to="/team">OUR TEAM</Link>
            <Link to="/contact" className="active">CONTACT</Link>
          </div>
          <Link to="/contact" className="nav-btn" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            GET STARTED
          </Link>
          <button className="mobile-menu-btn">
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="contact-main">
        <div className="contact-wrapper">
          <header className="contact-header">
            <h1 className="contact-title">Hubungi Kami</h1>
            <p className="contact-subtitle">
              Sampaikan pesan Anda dan tim ahli kami akan membantu transformasi digital Anda.
            </p>
          </header>

          <form className="glass-panel" onSubmit={handleSubmit}>
            {/* Subtle internal glow */}
            <div className="form-glow"></div>

            <div className="form-content">
              <div className="form-group">
                <label className="form-label" htmlFor="name">Nama Lengkap</label>
                <input 
                  className="form-input" 
                  id="name" 
                  name="name" 
                  placeholder="John Doe" 
                  type="text" 
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Alamat Email</label>
                <input 
                  className="form-input" 
                  id="email" 
                  name="email" 
                  placeholder="john@example.com" 
                  type="email" 
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Pesan</label>
                <textarea 
                  className="form-textarea" 
                  id="message" 
                  name="message" 
                  placeholder="Jelaskan kebutuhan Anda..." 
                  rows="4"
                  required
                ></textarea>
              </div>
            </div>

            <button className="submit-btn" type="submit">
              Kirim pesan ke DIGITARA
            </button>
          </form>

          {/* Success State */}
          {isSubmitted && (
            <div className="modal-overlay">
              <div className="modal-content">
                <div className="modal-glow"></div>
                <span className="material-symbols-outlined modal-icon">check_circle</span>
                <h3 className="modal-title">Pesan Terkirim</h3>
                <p className="modal-text">Terima kasih atas pesan Anda! Tim kami akan segera menghubungi.</p>
                <button className="modal-btn" onClick={closeModal}>SELESAI</button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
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
      </footer>
    </div>
  );
};

export default ContactUs;
