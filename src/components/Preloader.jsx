import { motion } from 'framer-motion';
import './Preloader.css';

const Preloader = () => {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: '-100vh' }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 2 }}
      className="preloader-container"
    >
      <div className="preloader-text-wrapper">
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="preloader-text"
        >
          KAUSHTUBH PANDEY
        </motion.div>
      </div>
      <motion.div 
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="preloader-progress"
      />
    </motion.div>
  );
};

export default Preloader;
