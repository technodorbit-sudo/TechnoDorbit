import { motion } from 'framer-motion';
import { Code2, Palette, Smartphone, Globe, Layers, Cpu } from 'lucide-react';
import './Services.css';

const services = [
  {
    icon: <Globe size={32} />,
    title: 'Web Development',
    desc: 'Custom, scalable, and secure web applications built with the latest technologies.'
  },
  {
    icon: <Palette size={32} />,
    title: 'UI/UX Design',
    desc: 'Beautiful, intuitive, and user-centered designs that drive engagement.'
  },
  {
    icon: <Smartphone size={32} />,
    title: 'Mobile Apps',
    desc: 'High-performance cross-platform mobile applications for iOS and Android.'
  },
  {
    icon: <Code2 size={32} />,
    title: 'API Development',
    desc: 'Robust and secure APIs to power your applications and integrations.'
  },
  {
    icon: <Layers size={32} />,
    title: 'Cloud Solutions',
    desc: 'Scalable cloud infrastructure and deployment strategies.'
  },
  {
    icon: <Cpu size={32} />,
    title: 'AI Integration',
    desc: 'Smart solutions leveraging the power of artificial intelligence.'
  }
];

const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <section id="services" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Our <span className="text-gradient">Services</span></h2>
        <p className="section-subtitle">
          Comprehensive digital solutions to help your business grow and thrive in the modern landscape.
        </p>
      </motion.div>

      <motion.div 
        className="services-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {services.map((service, index) => (
          <motion.div 
            key={index} 
            className="service-card glass-panel"
            variants={cardVariants}
            whileHover={{ scale: 1.05, rotate: 2 }}
          >
            <div className="service-icon">
              {service.icon}
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
            <div className="service-border-glow"></div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Services;
