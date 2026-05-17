import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Generate random particles
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <section id="home" className="hero-section">
      {/* Background Particles */}
      <div className="particles-container">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="particle"
            style={{
              width: p.size,
              height: p.size,
              top: p.top,
              left: p.left,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="hero-container">
        {/* Left Content */}
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          
          <motion.h1 variants={itemVariants} className="hero-title">
            We Build <br />
            <span className="text-gradient">Modern Digital</span> <br />
            Experiences
          </motion.h1>
          
          <motion.p variants={itemVariants} className="hero-desc">
            Transform your vision into reality with our cutting-edge design and development solutions. We create beautiful, fast, and scalable digital products.
          </motion.p>
          
          <motion.div variants={itemVariants} className="hero-buttons">
            <button className="btn-primary flex-center gap-2">
              Start a Project <ArrowRight size={18} />
            </button>
            <button className="btn-secondary">View Portfolio</button>
          </motion.div>
        </motion.div>

        {/* Right Content - Floating Gradient Blobs */}
        <motion.div 
          className="hero-visuals"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="blob-container">
            <motion.div 
              className="blob blob-1"
              animate={{
                x: [0, 30, -20, 0],
                y: [0, -40, 20, 0],
                rotate: [0, 90, 180, 360],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="blob blob-2"
              animate={{
                x: [0, -40, 20, 0],
                y: [0, 30, -30, 0],
                rotate: [360, 180, 90, 0],
              }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />
            <div className="glass-card main-glass-card">
              <div className="card-header">
                <div className="dot red"></div>
                <div className="dot yellow"></div>
                <div className="dot green"></div>
              </div>
              <div className="card-body">
                <div className="skeleton-line w-3/4"></div>
                <div className="skeleton-line w-full"></div>
                <div className="skeleton-line w-5/6"></div>
                <div className="skeleton-line w-1/2 mt-4"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 15, 0] }}
        transition={{ 
          opacity: { delay: 1.5, duration: 1 },
          y: { repeat: Infinity, duration: 2, ease: "easeInOut" } 
        }}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <ChevronDown size={36} color="var(--accent-primary)" />
      </motion.div>
    </section>
  );
};

export default Hero;
