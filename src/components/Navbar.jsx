import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`navbar ${scrolled ? 'scrolled glass' : ''}`}
    >
      <div className="nav-container">
        <div aria-hidden="true"></div>

        <div className="nav-links desktop-only">
          <a href="#home" className="nav-link hover-trigger">Home</a>
          <a href="#skills" className="nav-link hover-trigger">Skills</a>
          <a href="#services" className="nav-link hover-trigger">Services</a>
          <a href="#experience" className="nav-link hover-trigger">Experience</a>
          <a href="#projects" className="nav-link hover-trigger">Projects</a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=simplyaravv@gmail.com" target="_blank" rel="noreferrer" className="nav-btn hover-trigger">Contact Me</a>
        </div>

        <button 
          className="mobile-menu-btn mobile-only"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <i className="bi bi-x-lg" style={{ fontSize: '24px' }}></i> : <i className="bi bi-list" style={{ fontSize: '24px' }}></i>}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ x: '100%' }}
          animate={{ x: mobileMenuOpen ? 0 : '100%' }}
          transition={{ type: 'tween' }}
          className="mobile-menu"
        >
          <a href="#home" className="nav-link hover-trigger" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#skills" className="nav-link hover-trigger" onClick={() => setMobileMenuOpen(false)}>Skills</a>
          <a href="#services" className="nav-link hover-trigger" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#experience" className="nav-link hover-trigger" onClick={() => setMobileMenuOpen(false)}>Experience</a>
          <a href="#projects" className="nav-link hover-trigger" onClick={() => setMobileMenuOpen(false)}>Projects</a>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
