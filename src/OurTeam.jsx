import React from 'react';
import { Link } from 'react-router-dom';
import './OurTeam.css';

const OurTeam = () => {
  return (
    <div className="team-page">
      {/* TopNavBar */}
      <header className="navbar">
        <div className="nav-container">
          <Link className="nav-logo" to="/">DIGITARA</Link>
          <nav className="nav-links">
            <Link to="/about">ABOUT US</Link>
            <Link to="/services">SERVICES</Link>
            <Link to="/team" className="active">OUR TEAM</Link>
            <Link to="/contact">CONTACT</Link>
          </nav>
          <Link to="/contact" className="nav-btn" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            GET STARTED
          </Link>
          <button className="mobile-menu-btn">
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="team-main">
        <div className="team-particle-bg"></div>
        
        {/* Hero Section */}
        <section className="team-hero">
          <h1 className="team-title">
            The Architects of <br/>
            <span className="cosmic-gradient-text team-title-bold">Digital Transformation</span>
          </h1>
          <p className="team-subtitle">
            Meet the visionary minds engineering the future of enterprise scale. Precision data meets infinite possibility.
          </p>
        </section>

        {/* Team Roster */}
        <section className="team-roster">
          {/* Founder Level */}
          <div className="founder-section">
            <div className="founder-glow"></div>
            <h2 className="section-label">Executive Leadership</h2>
            <div className="founder-card-wrapper">
              <div className="team-glass-panel founder-card">
                <div className="founder-img-wrapper">
                  <img 
                    alt="Muhammad fathansyah wijaya" 
                    className="team-img founder-img" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBv-S0ddxrRovBBAHIyXd56ULHtHQ2aKp150fYdOAABfVloVhILd_MCoP50afi2s8JcvrcyQcm0VDR4bNPqpx5w1mfr0ktKlN34_W7twOscEd3kJEdtYZrQ5a2xKeeEYKK-BkT7plVgG2pSFobUQYZUppgHMAK68-7mx0kiVzOxASoDbLi8T5fBylIX2XxSfo7V3gKx7rlhoEQM6rYIzeQcfag-LCACUYBQxxC-MXMVntIcsRvUGHxc8IETdO-Ka3ElqCY_aOTBocs"
                  />
                </div>
                <h3 className="member-name">Muhammad fathansyah wijaya</h3>
                <p className="member-role">Founder &amp; CEO</p>
              </div>
            </div>
          </div>

          {/* Management Level */}
          <div>
            <h2 className="section-label section-label-variant">Operations &amp; Support</h2>
            <div className="management-grid">
              <div className="team-glass-panel management-card">
                <div className="management-img-wrapper">
                  <img 
                    alt="Juan Rexy pratama" 
                    className="team-img" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8ZbdBDad0O55l5yB3PerIR1zccxoCife1yj9a8LkHq2c2yftES-1fC3CY0dpZGRsOLTgBN8qH285umTo1a_VwXA791QJqkzuR7xSpz9YM6dhBhf0XvVl191eWtzaN46HYtumGQ6GgZFCTfnZfoHbqQZajT8APmvwTmBN0HCPNXG2VNzclryzV6Ej6rge_7_Jqw-To9J6b_8SHfLnnr7xjC-zANgW56zR4b80p8Cwh82eXVGPDbZSudallXBHzjXZHEvFY7_OvCdo"
                  />
                </div>
                <div className="management-info">
                  <h3 className="management-name">Juan Rexy pratama</h3>
                  <p className="management-role">Manager</p>
                  <p className="member-desc">Orchestrating daily operations and ensuring seamless execution of strategic initiatives across all departments.</p>
                </div>
              </div>
              
              <div className="team-glass-panel management-card">
                <div className="management-img-wrapper">
                  <img 
                    alt="Fayed yamani" 
                    className="team-img" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJD_zPuYf4HAk8GS6yJP4eZSo_zLEFSUMfXISfVqj5YKRvGECiedx8wtDOoGAz1pPHUOlqneIEHTNLSX6m3sxxTU1d7BHVZoApQAPV1uPUrDnHgfscTHp8R2QCuOaCYv7XMNz9PUl9f_vwTsykjYQasm9iSy9lOSAo5PamFnvkITYCjfAEjHoZzfaDRelLcyvm_K4drVBRiB51S0XcBKps4MKALB2-Rz947oiNG3UyTttMOgUjHyXdWAjulvKk0TjRr3CBQjvMB78"
                  />
                </div>
                <div className="management-info">
                  <h3 className="management-name">Fayed yamani</h3>
                  <p className="management-role">Support Manager</p>
                  <p className="member-desc">Dedicated to client success, managing communication channels and resolving complex operational hurdles.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Dev Team Level */}
          <div>
            <h2 className="section-label section-label-variant">Engineering Core</h2>
            <div className="dev-grid">
              <div className="dev-card">
                <div className="dev-header">
                  <div className="dev-img-wrapper">
                    <img 
                      alt="Muhammad abiyasa sergio" 
                      className="team-img" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIPNBTMVvCTTHv2W4wdJ6gDZtubuc-uhcTunpHQe2BBWK-Qr52Plj1yXewmHJRpXxIt4ZOzywisMdye3y-EhTQUKUEYs2PTsGYBrtMuKOKZkhNFPlV0jQeafDJu8CexdxvUCsE4USwDCvo_p4kXNkAFoRWxKFHTszElZ-n0leaw_qKUs82rE-EZKDC_zCExy2rTBQwNFSrZU4G9sIan8xBqWqHDGJkdWQrfg-yvNaFcmbCRAs20dB_rcnSC6f-XnU807IX-qOO488"
                    />
                  </div>
                  <div>
                    <h3 className="dev-name">Muhammad abiyasa sergio</h3>
                    <p className="dev-role">
                      <span className="material-symbols-outlined" style={{fontSize: "16px"}}>code</span> 
                      Leader Developer
                    </p>
                  </div>
                </div>
                <p className="member-desc">Architecting scalable solutions and leading the engineering team through complex technological transformations.</p>
              </div>

              <div className="dev-card">
                <div className="dev-header">
                  <div className="dev-img-wrapper">
                    <img 
                      alt="Muhammad davvy alfitrah" 
                      className="team-img" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgv5TLDnXDRwAFVpFvDlg23EfTvjWa4i0S-5wIaaFzOPVmYCcNubQVTuPFNbN5KlrMcB0tIxK0KMLlstaULelrAGarLOczMdA5vO7-ykqgNfUU0lvBcyOjjWRZrWQyFVQ5cXnwJOPIYqohsUDKedMN7g6ze0l_gDpl6sYG9ab7k44jb948LK4SlFBdWHqD4P9egbiR6f7eVTF1oGA-0tOHwfManoea8l4magMrUh-xHPeu_0RmuWUWRj8vPSdEXJuaxiCdAgCK5e4"
                    />
                  </div>
                  <div>
                    <h3 className="dev-name">Muhammad davvy alfitrah</h3>
                    <p className="dev-role">
                      <span className="material-symbols-outlined" style={{fontSize: "16px"}}>terminal</span> 
                      Developer
                    </p>
                  </div>
                </div>
                <p className="member-desc">Implementing robust codebases and driving innovation across our core digital product offerings.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-divider"></div>
        <div className="footer-container">
          <div className="footer-logo">
            DIGITARA
          </div>
          <div className="footer-copy">
            © 2024 DIGITARA celestial transformation. all rights reserved.
          </div>
          <nav className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookies">Cookie Settings</a>
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default OurTeam;
