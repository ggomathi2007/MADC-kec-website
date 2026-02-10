import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        
        {/* Logo */}
        <Link to="/" className="nav-logo-link">
          <div className="nav-logo">
            <div className="logo-circle">
              <span className="logo-emoji">📱</span>
            </div>
            <div className="logo-text-container">
              <span className="logo-text-main">MADC</span>
              <span className="logo-text-sub">Kongu Engineering College</span>
            </div>
          </div>
        </Link>
        
        {/* Menu Items */}
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            <span className="link-icon">🏠</span>
            <span className="link-text">Home</span>
            <span className="link-underline"></span>
          </Link>

          <Link 
            to="/team" 
            className={`nav-link ${isActive('/team') ? 'active' : ''}`}
          >
            <span className="link-icon">👥</span>
            <span className="link-text">Team</span>
            <span className="link-underline"></span>
          </Link>

          <Link 
            to="/events" 
            className={`nav-link ${isActive('/events') ? 'active' : ''}`}
          >
            <span className="link-icon">🎯</span>
            <span className="link-text">Events</span>
            <span className="link-underline"></span>
          </Link>

          <Link 
            to="/contact" 
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
          >
            <span className="link-icon">📞</span>
            <span className="link-text">Contact</span>
            <span className="link-underline"></span>
          </Link>

          <Link to="/contact" className="nav-cta-btn">
            <span className="cta-icon">✨</span>
            <span>Join Us</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className={`nav-toggle ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span className="toggle-line"></span>
          <span className="toggle-line"></span>
          <span className="toggle-line"></span>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && <div className="nav-overlay" onClick={toggleMenu}></div>}
    </nav>
  );
};

export default Navbar;