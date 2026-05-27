import { type FC, useState, useEffect } from 'react';
import './Navbar.css';

export const Navbar: FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand Logo & Name */}
        <a href="#" className="navbar-brand" onClick={(e) => handleNavClick(e, 'hero')}>
          <img src="/src/assets/logo.svg" alt="TradeLogics Logo" className="navbar-logo" />
          <span className="navbar-title">Trade<span className="navbar-accent">Logics</span></span>
        </a>

        {/* Desktop Navigation */}
        <nav className="navbar-menu-desktop">
          <a href="#services" onClick={(e) => handleNavClick(e, 'services')} className="nav-link">Services</a>
          <a href="#sandbox" onClick={(e) => handleNavClick(e, 'sandbox')} className="nav-link">AI Sandbox</a>
          <a href="#tech" onClick={(e) => handleNavClick(e, 'tech')} className="nav-link">Tech Stack</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="nav-link">Contact</a>
        </nav>

        {/* Action Button */}
        <div className="navbar-actions">
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="btn-navbar">
            Get Started
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className={`navbar-hamburger ${isMobileMenuOpen ? 'hamburger-active' : ''}`} 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`navbar-menu-mobile ${isMobileMenuOpen ? 'mobile-menu-active' : ''}`}>
        <nav className="mobile-nav-links">
          <a href="#services" onClick={(e) => handleNavClick(e, 'services')} className="mobile-nav-link">Services</a>
          <a href="#sandbox" onClick={(e) => handleNavClick(e, 'sandbox')} className="mobile-nav-link">AI Sandbox</a>
          <a href="#tech" onClick={(e) => handleNavClick(e, 'tech')} className="mobile-nav-link">Tech Stack</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="mobile-nav-link">Contact</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="btn-mobile-nav">Get Started</a>
        </nav>
      </div>
    </header>
  );
};
