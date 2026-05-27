import type { FC } from 'react';
import './Footer.css';

export const Footer: FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer-section">
      <div className="container footer-container">
        
        {/* Left Grid: Branding Details */}
        <div className="footer-branding">
          <a href="#" onClick={handleScrollToTop} className="footer-brand">
            <img src="/src/assets/logo.svg" alt="TradeLogics Logo" className="footer-logo" />
            <span className="footer-title">Trade<span className="footer-accent">Logics</span></span>
          </a>
          <p className="footer-tagline">
            Engineering premium custom architectures, next-generation enterprise applications, and autonomous AI agents designed to automate operations and scale capabilities.
          </p>
          <div className="footer-socials">
            <a href="#" className="social-icon-btn" aria-label="Github Link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a href="#" className="social-icon-btn" aria-label="LinkedIn Link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="#" className="social-icon-btn" aria-label="Twitter Link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
          </div>
        </div>

        {/* Right Grids: Directory Links */}
        <div className="footer-links-grid">
          
          {/* Solutions Column */}
          <div className="footer-col">
            <span className="footer-col-title">Solutions</span>
            <ul className="footer-ul">
              <li><a href="#services" className="footer-link">Custom Software</a></li>
              <li><a href="#services" className="footer-link">Autonomous Agents</a></li>
              <li><a href="#services" className="footer-link">Interactive Interfaces</a></li>
              <li><a href="#services" className="footer-link">Cloud Scalability</a></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="footer-col">
            <span className="footer-col-title">Resources</span>
            <ul className="footer-ul">
              <li><a href="#tech" className="footer-link">Tech Stack</a></li>
              <li><a href="#sandbox" className="footer-link">AI Sandbox</a></li>
              <li><a href="#" className="footer-link">API Docs</a></li>
              <li><a href="#" className="footer-link">System Status</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="footer-col">
            <span className="footer-col-title">Company</span>
            <ul className="footer-ul">
              <li><a href="#contact" className="footer-link">About TradeLogics</a></li>
              <li><a href="#contact" className="footer-link">Contact Sales</a></li>
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Terms of Service</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Footer Bottom copyright bar */}
      <div className="footer-bottom">
        <div className="container bottom-container">
          <span className="copyright-text">
            &copy; {currentYear} TradeLogics Inc. All rights reserved. Made for enterprise reliability.
          </span>
          <span className="bottom-tag">
            System Node: active-primary-us-east
          </span>
        </div>
      </div>
    </footer>
  );
};
