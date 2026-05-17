import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/images/logo.jpeg';
import TransparentLogo from './TransparentLogo';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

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
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
    >
      <div className="navbar-container">
        <div className="logo-container">
          <TransparentLogo src={logo} alt="Techno Dorbit" style={{ height: '80px', objectFit: 'contain' }} />
        </div>

        <ul className="nav-links">
          {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
            <motion.li 
              key={item}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <a href={`#${item.toLowerCase()}`} className="nav-link">
                {item}
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.button 
          className="btn-primary nav-cta"
          whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0, 229, 255, 0.6)" }}
          whileTap={{ scale: 0.95 }}
        >
          Get Started
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
