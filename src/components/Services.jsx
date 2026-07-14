import { motion } from 'framer-motion';
import './Services.css';

const services = [
  {
    title: "Premium Web Architecture & E-commerce",
    description: "End-to-end development of scalable, high-performance web applications and bespoke e-commerce platforms using Next.js, React, and modern state management.",
    icon: "bi-layers-fill"
  },
  {
    title: "AI Integration & Legal Tech",
    description: "Integrating powerful AI models (Groq, LLaMA3, Gemini) to build intelligent dashboards, automate processing, and simplify complex data for end users.",
    icon: "bi-bar-chart-line-fill"
  },
  {
    title: "Cybersecurity & Forensic Strategy",
    description: "Applying industry-standard threat modeling, risk assessments, and secure coding practices to fortify application infrastructure.",
    icon: "bi-shield-lock-fill"
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <motion.div
        initial={{ opacity: 0, y: 50, filter: 'blur(10px)', scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
        viewport={{ amount: 0.2 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="section-header"
      >
        <h2 className="section-title">Professional <span className="gradient-text">Services</span></h2>
        <p className="section-subtitle">What I can do for you</p>
      </motion.div>

      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)', scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
            viewport={{ amount: 0.2 }}
            transition={{ duration: 1, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="service-card hover-trigger"
          >
            <div className="service-icon">
              <i className={`bi ${service.icon}`}></i>
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
