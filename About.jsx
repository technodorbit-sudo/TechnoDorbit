import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Target, Users, Zap } from 'lucide-react';
import './About.css';

// Simple counter component
const Counter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTime = null;
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / duration, 1);
        
        // Easing function for smooth stop
        const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
        
        setCount(Math.floor(easeOutQuart * end));
        
        if (progress < duration) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="counter-val">
      {count}{suffix}
    </span>
  );
};

const About = () => {
  return (
    <section id="about" className="section-container">
      <div className="about-grid">
        {/* Left Side: Image with Zoom Effect */}
        <motion.div 
          className="about-image-wrapper"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-image-container glass-panel">
            <div className="image-overlay"></div>
            {/* Abstract visual instead of actual image for now */}
            <div className="abstract-image">
               <div className="abstract-shape shape-1"></div>
               <div className="abstract-shape shape-2"></div>
               <div className="abstract-shape shape-3"></div>
               <div className="grid-overlay"></div>
            </div>
          </div>
          
          {/* Floating stat card */}
          <motion.div 
            className="floating-stat glass-panel"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <div className="stat-icon"><Users size={24} /></div>
            <div className="stat-info">
              <Counter end={500} suffix="+" />
              <span className="stat-label">Happy Clients</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title text-left">
            Crafting Digital <span className="text-gradient">Masterpieces</span>
          </h2>
          <p className="about-desc">
            We are a team of passionate designers, developers, and strategists dedicated to helping businesses succeed in the digital world. Our approach combines creativity with technical excellence.
          </p>
          
          <div className="features-list">
            <div className="feature-item">
              <div className="feature-icon-wrapper"><Target size={24} /></div>
              <div>
                <h3 className="feature-title">Precision Execution</h3>
                <p className="feature-desc">Every pixel and line of code is crafted with purpose and precision.</p>
              </div>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper"><Zap size={24} /></div>
              <div>
                <h3 className="feature-title">Lightning Fast</h3>
                <p className="feature-desc">Optimized for performance to deliver the best user experience.</p>
              </div>
            </div>
          </div>

          <div className="stats-row">
            <div className="stat-block">
              <Counter end={150} suffix="+" />
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-block">
              <Counter end={10} suffix="+" />
              <span className="stat-label">Years Experience</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
