import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Experience.css';

const milestones = [
  {
    title: "Vibe2Ship Hackathon",
    company: "Coding Ninjas & Google",
    date: "July 2026",
    certImage: "vibe2ship.png",
  },
  {
    title: "Exploratory Data Analysis (Gold)",
    company: "NASSCOM",
    date: "July 21st, 2026",
    certImage: "nasscom-gold.png",
  },
  {
    title: "Software Engineering Job Simulation",
    company: "JPMorgan Chase & Co.",
    date: "June 21st, 2026",
    certImage: "jpmorgan.jpg",
  },
  {
    title: "GenAI Powered Data Analytics Job Simulation",
    company: "TATA",
    date: "June 21st, 2026",
    certImage: "tata.jpg",
  },
  {
    title: "Data Science Job Simulation",
    company: "British Airways",
    date: "June 21st, 2026",
    certImage: "british-airways.jpg",
  },
  {
    title: "Cyber Job Simulation",
    company: "Deloitte",
    date: "June 20th, 2026",
    certImage: "deloitte-cyber.jpg",
  },
  {
    title: "Data Analytics Job Simulation",
    company: "Deloitte",
    date: "June 20th, 2026",
    certImage: "deloitte-data.jpg",
  },
  {
    title: "Technology Job Simulation",
    company: "Deloitte",
    date: "June 20th, 2026",
    certImage: "deloitte-tech.jpg",
  },
  {
    title: "Full Stack Python Intern",
    company: "SRDT Pvt. Ltd.",
    date: "July 2025 - August 2025",
    certImage: "srdt.jpg",
  }
];

const Experience = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="experience" className="experience-section">
      <motion.div
        initial={{ opacity: 0, y: 50, filter: 'blur(10px)', scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
        viewport={{ amount: 0.1, margin: "-50px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="section-header"
      >
        <h2 className="section-title">My <span className="gradient-text">Milestones</span></h2>
        <p className="section-subtitle">Certifications and Virtual Experiences</p>
      </motion.div>

      <div className="milestone-grid">
        {milestones.map((milestone, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            animate={{ y: [0, -10, 0] }}
            viewport={{ amount: 0.1, margin: "-50px" }}
            transition={{ 
              opacity: { duration: 1, delay: (index % 3) * 0.15, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 1, delay: (index % 3) * 0.15, ease: [0.16, 1, 0.3, 1] },
              filter: { duration: 1, delay: (index % 3) * 0.15, ease: [0.16, 1, 0.3, 1] },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }
            }}
            className="milestone-card hover-trigger"
            onClick={() => milestone.certImage && setSelectedCert(milestone.certImage)}
          >
            {milestone.certImage && (
              <div className="milestone-image-wrapper">
                <img 
                  src={`/certificates/${milestone.certImage}`} 
                  alt={`${milestone.company} Certificate`} 
                  className="milestone-image" 
                />
              </div>
            )}
            <div className="milestone-meta">
              <span>{milestone.date}</span>
              <h3>{milestone.title}</h3>
              <p>{milestone.company}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="cert-modal-backdrop hover-trigger"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="cert-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="cert-modal-close hover-trigger" onClick={() => setSelectedCert(null)}>
                <i className="bi bi-x-lg"></i>
              </button>
              <img src={`/certificates/${selectedCert}`} alt="Full Certificate" className="full-cert-image" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;
