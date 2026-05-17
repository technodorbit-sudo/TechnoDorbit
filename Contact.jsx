import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="section-title">Get in <span className="text-gradient">Touch</span></h2>
        <p className="section-subtitle">
          Have a project in mind? We'd love to hear about it. Send us a message and we'll respond as soon as possible.
        </p>
      </motion.div>

      <div className="contact-container">
        {/* Contact Info */}
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="info-card glass-panel">
            <div className="info-icon"><Mail size={24} /></div>
            <div>
              <h3>Email Us</h3>
              <p>hello@technodorbit.com</p>
            </div>
          </div>
          
          <div className="info-card glass-panel">
            <div className="info-icon"><Phone size={24} /></div>
            <div>
              <h3>Call Us</h3>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
          
          <div className="info-card glass-panel">
            <div className="info-icon"><MapPin size={24} /></div>
            <div>
              <h3>Visit Us</h3>
              <p>123 Innovation Drive, Tech City, TC 90210</p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          className="contact-form-wrapper glass-panel"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" className="glow-input" placeholder="John Doe" />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" className="glow-input" placeholder="john@example.com" />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" className="glow-input" placeholder="Tell us about your project..."></textarea>
            </div>
            
            <button type="submit" className="btn-primary submit-btn pulse-btn">
              Send Message <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
