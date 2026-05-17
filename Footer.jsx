import { MessageCircle, Briefcase, Code2, Camera } from 'lucide-react';
import logo from '../assets/images/logo.jpeg';
import TransparentLogo from './TransparentLogo';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer section-container">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="logo-container">
            <TransparentLogo src={logo} alt="Techno Dorbit" style={{ height: '70px', objectFit: 'contain' }} />
          </div>
          <p className="footer-desc">
            Building modern, scalable, and beautiful digital experiences for forward-thinking companies.
          </p>
          <div className="social-links">
            <a href="#" className="social-link" aria-label="Twitter">
              <MessageCircle size={20} />
            </a>
            <a href="#" className="social-link" aria-label="LinkedIn">
              <Briefcase size={20} />
            </a>
            <a href="#" className="social-link" aria-label="GitHub">
              <Code2 size={20} />
            </a>
            <a href="#" className="social-link" aria-label="Instagram">
              <Camera size={20} />
            </a>
          </div>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-heading">Services</h4>
          <ul className="footer-links">
            <li><a href="#">Web Development</a></li>
            <li><a href="#">UI/UX Design</a></li>
            <li><a href="#">Mobile Apps</a></li>
            <li><a href="#">Cloud Solutions</a></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-heading">Company</h4>
          <ul className="footer-links">
            <li><a href="#about">About Us</a></li>
            <li><a href="#projects">Careers</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-heading">Legal</h4>
          <ul className="footer-links">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Cookie Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} TechnoDorbit. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy</a>
          <span className="separator">•</span>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
