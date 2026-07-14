import { motion } from 'framer-motion';
import './Skills.css';

const skillCategories = [
  {
    title: "Languages & Frontend",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "Python", "SQL"],
    icon: "bi-code-slash"
  },
  {
    title: "Backend & Frameworks",
    skills: ["Node.js", "Express", "NextAuth.js", "Redis", "FastAPI", "Django", "REST APIs"],
    icon: "bi-server"
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "SQLite", "H2 Database"],
    icon: "bi-database-fill"
  },
  {
    title: "Data & AI",
    skills: ["Groq AI (LLaMA3)", "Gemini Vision API", "Machine Learning", "Pandas", "Scikit-learn"],
    icon: "bi-robot"
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Docker", "Postman", "Tableau", "VS Code"],
    icon: "bi-tools"
  }
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <motion.div
        initial={{ opacity: 0, y: 50, filter: 'blur(10px)', scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
        viewport={{ amount: 0.2 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="section-header"
      >
        <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
        <p className="section-subtitle">What I bring to the table</p>
      </motion.div>

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)', scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
            viewport={{ amount: 0.1, margin: "-50px" }}
            transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="skill-card hover-trigger"
          >
            <div className="skill-icon-wrapper">
              <i className={`bi ${category.icon} gradient-text`}></i>
            </div>
            <h3 className="skill-category-title">{category.title}</h3>
            <div className="skill-tags">
              {category.skills.map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
