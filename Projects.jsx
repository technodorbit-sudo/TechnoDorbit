import { motion } from 'framer-motion';
import { ExternalLink, Code2 } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'Web Application',
    desc: 'A full-stack e-commerce solution with real-time inventory and payment processing.',
    tech: ['React', 'Node.js', 'MongoDB']
  },
  {
    title: 'FinTech Dashboard',
    category: 'SaaS',
    desc: 'Analytics dashboard for financial institutions with predictive modeling.',
    tech: ['Vue', 'Python', 'AWS']
  },
  {
    title: 'HealthCare App',
    category: 'Mobile App',
    desc: 'Patient management and telemedicine mobile application.',
    tech: ['React Native', 'Firebase']
  },
  {
    title: 'AI Content Generator',
    category: 'AI Application',
    desc: 'Automated content creation tool powered by large language models.',
    tech: ['Next.js', 'OpenAI API']
  }
];

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="projects" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>
        <p className="section-subtitle">
          Explore our latest work and see how we've helped businesses achieve their digital goals.
        </p>
      </motion.div>

      <motion.div 
        className="projects-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {projects.map((project, index) => (
          <motion.div 
            key={index} 
            className="project-card"
            variants={cardVariants}
          >
            <div className="project-image-container">
              {/* Abstract background placeholder for project images */}
              <div className={`project-image-placeholder variant-${index % 4}`}>
                 <span className="placeholder-text">{project.title.substring(0,2)}</span>
              </div>
              
              {/* Overlay Slide */}
              <div className="project-overlay">
                <div className="project-links">
                  <a href="#" className="project-link-btn" aria-label="View Live">
                    <ExternalLink size={20} />
                  </a>
                  <a href="#" className="project-link-btn" aria-label="View Source">
                    <Code2 size={20} />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="project-info">
              <span className="project-category">{project.category}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
