import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-content">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-text"
        >
          <div className="code-badge mono">
            <span className="keyword">const</span> <span className="variable">profile</span> = <span className="string">"Strategic IT Director"</span>;
          </div>
          
          <h1 className="name">
            Digital Transformation <br/>
            <span className="highlight-text">Specialist.</span>
          </h1>
          
          <p className="description">
            Bridging the gap between technology and business value. I specialize in building cross-border teams, 
            driving digital transformation, and delivering scalable enterprise solutions.
          </p>
          
          <div className="hero-actions mono">
            <a href="#projects" className="btn-primary">
              _view_projects
            </a>
            <a href="#contact" className="btn-secondary">
              _contact_me
            </a>
          </div>
          
          <div className="tech-stack-hero mono">
             <span>// tech_stack: </span>
             <span className="tech-item">React</span>
             <span className="tech-item">Node.js</span>
             <span className="tech-item">AWS</span>
             <span className="tech-item">SAP</span>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="scroll-indicator mono"
      >
        <span>scroll_down();</span>
      </motion.div>
    </section>
  );
};

export default Hero;
