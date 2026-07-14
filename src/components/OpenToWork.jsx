import { motion } from 'framer-motion';
import './OpenToWork.css';

const OpenToWork = () => {
  return (
    <section id="contact" className="open-to-work-section">
      <motion.div 
        initial={{ opacity: 0, y: 50, filter: 'blur(10px)', scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
        viewport={{ amount: 0.3 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="cta-container"
      >
        <h2 className="cta-title">LET&apos;S WORK <br/>TOGETHER.</h2>
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=simplyaravv@gmail.com" target="_blank" rel="noreferrer" className="cta-btn hover-trigger">
          [ GET IN TOUCH ]
        </a>
      </motion.div>
    </section>
  );
};

export default OpenToWork;
