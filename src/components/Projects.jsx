
import { useState } from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

const projects = [
  {
    title: "Community Hero",
    description: "Hyperlocal Civic Issue Reporting Platform. Architected a full-stack civic tech platform enabling users to report local issues with location tagging. Seamlessly integrated Google's Gemini Vision API to automatically analyze uploaded images and classify issue type and severity in real-time.",
    tech: ["React", "FastAPI", "MongoDB", "Gemini Vision API"],
    date: "June 2026 - Present",
    github: "https://github.com/simplyarav/community-hero-app",
    live: "https://community-hero-317771675760.asia-southeast1.run.app"
  },
  {
    title: "NyaySahayak",
    description: "A next-generation court case management system to streamline legal proceedings and tackle case pendency. Features a Pendency Tracking Engine, AI-Powered Simplification using Groq AI (LLaMA3), and a secure Timeline Ledger.",
    tech: ["Next.js", "TailwindCSS", "MongoDB", "Groq AI", "GSAP"],
    date: "2025 - 2026",
    github: "https://github.com/simplyarav/NyaySetu",
    live: "https://nyaysahayaki.vercel.app"
  },
  {
    title: "Syuta",
    description: "A high-performance premium streetwear e-commerce platform featuring a custom neo-brutalist design system, dynamic product catalogs with regex search, JWT-based authentication, and a comprehensive admin dashboard.",
    tech: ["Next.js", "React", "Tailwind CSS", "MongoDB", "Zustand"],
    date: "2025",
    github: "https://github.com/simplyarav/Syuta",
    live: "https://syuta.vercel.app/"
  },
  {
    title: "Personal Portfolio",
    description: "An ultra-premium, interactive personal portfolio website showcasing my skills as a Software, Data & AI Architect. Features cinematic GSAP animations, Framer Motion physics, and a custom design system.",
    tech: ["React", "Vite", "Framer Motion", "GSAP"],
    date: "July 2026",
    github: "https://github.com/simplyarav/portfolio",
    live: "https://kaushtubhpandey.vercel.app/"
  }
];

const Projects = () => {
  const [showSecret, setShowSecret] = useState(false);

  return (
    <section id="projects" className="projects-section">
      <motion.div
        initial={{ opacity: 0, y: 50, filter: 'blur(10px)', scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="section-header"
      >
        <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
        <p className="section-subtitle">Things I&apos;ve built</p>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)', scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
            viewport={{ amount: 0.2 }}
            transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="project-card hover-trigger"
          >
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i}>[{t}]</span>
                ))}
              </div>
            </div>
            
            <div className="project-links">
              <a href={project.github} className="hover-trigger" target="_blank" rel="noreferrer">
                <i className="bi bi-github"></i>
              </a>
              <a href={project.live} className="hover-trigger" target="_blank" rel="noreferrer">
                <i className="bi bi-box-arrow-up-right"></i>
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="projects-secret-container">
        {!showSecret ? (
          <button className="nav-btn hover-trigger secret-btn" onClick={() => setShowSecret(true)}>
            [ VIEW MORE ]
          </button>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="secret-message"
          >
            I have got more, but contact me in person to see them. 😉
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;
