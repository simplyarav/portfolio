import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const idCardContent = (
    <>
      <div className="id-card-lanyard"></div>
      <div className="id-card-glass">
        <img src="/profile.png" alt="Kaushtubh Pandey" className="id-card-photo" />
        <div className="id-card-details">
          <h4 className="id-card-name">KAUSHTUBH</h4>
          <p className="id-card-title">Full-Stack & AI Developer</p>
        </div>
      </div>
    </>
  );

  return (
    <section id="home" className="hero-section">
      {/* Desktop Card */}
      <motion.div 
        className="id-card-bg desktop-only-card"
        initial={{ y: -800 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 50, damping: 12, duration: 1.5 }}
      >
        <motion.div
           animate={{ rotate: [-4, 4, -4] }}
           transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
           style={{ transformOrigin: 'top center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          {idCardContent}
        </motion.div>
      </motion.div>

      <div className="hero-content">
        <div className="huge-title">
          <div className="overflow-hidden">
            <motion.div 
              initial={{ y: 150 }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 2.5 }}
              className="huge-text"
            >
              KAUSHTUBH
            </motion.div>
          </div>
          <div className="overflow-hidden">
            <motion.div 
              initial={{ y: 150 }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 2.6 }}
              className="huge-text"
            >
              PANDEY
            </motion.div>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 3.2 }}
          className="hero-bottom"
        >
          <div className="role-tag">[ SOFTWARE, DATA & AI ARCHITECT ]</div>
          <div className="bio-brutalist">
            Architecting premium web apps,<br/>
            e-commerce & AI solutions.
          </div>

          {/* Mobile Card - Exactly ordered between text and links */}
          <div className="id-card-wrapper mobile-only-card">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div className="id-card-glass" style={{ margin: 0 }}>
                <img src="/profile.png" alt="Kaushtubh Pandey" className="id-card-photo" />
                <div className="id-card-details">
                  <h4 className="id-card-name">KAUSHTUBH</h4>
                  <p className="id-card-title">Full-Stack & AI Developer</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/simplyarav" target="_blank" rel="noreferrer" className="hover-trigger">
              [ GITHUB ]
            </a>
            <a href="https://linkedin.com/in/kaushtubhpandey" target="_blank" rel="noreferrer" className="hover-trigger">
              [ LINKEDIN ]
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=simplyaravv@gmail.com" target="_blank" rel="noreferrer" className="hover-trigger">
              [ EMAIL ]
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
