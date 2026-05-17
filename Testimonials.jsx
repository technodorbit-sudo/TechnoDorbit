import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Quote, Star } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO at TechFlow",
    content: "TechnoDorbit completely transformed our digital presence. The new platform is not only beautiful but significantly faster.",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Founder, StartupX",
    content: "Working with this team was a breeze. They understood our vision perfectly and delivered beyond our expectations.",
    rating: 5
  },
  {
    name: "Emma Williams",
    role: "Marketing Director",
    content: "The attention to detail and creative solutions provided by TechnoDorbit helped us double our conversion rates in just 3 months.",
    rating: 5
  },
  {
    name: "David Miller",
    role: "Product Manager",
    content: "Outstanding technical expertise combined with stellar design capabilities. Highly recommended for complex projects.",
    rating: 4
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slider logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // Change slide every 5 seconds
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="section-title">Client <span className="text-gradient">Testimonials</span></h2>
        <p className="section-subtitle">
          Don't just take our word for it. Here's what our partners have to say about working with us.
        </p>
      </motion.div>

      <div className="testimonials-slider-container">
        <div className="testimonials-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-slide">
              <motion.div 
                className="testimonial-card glass-panel"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ 
                  opacity: index === currentIndex ? 1 : 0.5,
                  scale: index === currentIndex ? 1 : 0.9,
                  y: index === currentIndex ? [0, -10, 0] : 0 
                }}
                transition={{ 
                  opacity: { duration: 0.5 },
                  scale: { duration: 0.5 },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <div className="quote-icon">
                  <Quote size={40} />
                </div>
                
                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={i < testimonial.rating ? "star-filled" : "star-empty"} 
                      fill={i < testimonial.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                
                <p className="testimonial-content">"{testimonial.content}"</p>
                
                <div className="testimonial-author">
                  <div className="author-avatar">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="author-info">
                    <h4 className="author-name">{testimonial.name}</h4>
                    <span className="author-role">{testimonial.role}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
        
        {/* Slider Controls */}
        <div className="slider-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`slider-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
