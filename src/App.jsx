
import { ReactLenis } from 'lenis/react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Services from './components/Services';
import Experience from './components/Experience';
import Projects from './components/Projects';
import OpenToWork from './components/OpenToWork';

function App() {
  return (
    <ReactLenis root options={{ smoothTouch: true }}>
      <Preloader />
      <div className="app">
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          <Skills />
          <Services />
          <Experience />
          <Projects />
          <OpenToWork />
        </main>
      </div>
    </ReactLenis>
  );
}

export default App;
