import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section-padding about-section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title gradient-text">About Me</h2>
          <div className="section-line"></div>
        </motion.div>

        <div className="about-content">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="about-text glass-card"
          >
            <h3>Driven by Innovation & Data</h3>
            <p>
              I am Apichaya (Bowling), a <span className="highlight">Senior Web Developer</span> and UX/UI enthusiast based in Bangkok, Thailand.
              Currently serving as the <span className="highlight">CTO at SHIPPOP</span>, I specialize in bridging the gap between complex technical systems 
              and intuitive user experiences.
            </p>
            <p>
              My journey has taken me from hands-on development to leading technical strategy, where I oversee database design, API implementation, 
              and team mentorship. I am passionate about creating efficient, scalable solutions that solve real-world problems.
            </p>
            <p>
              When I'm not coding, I love exploring data analytics and staying up-to-date with the latest design trends.
            </p>

            <div className="about-actions">
              <a href="/resume.pdf" target="_blank" className="btn-resume-download">
                Download Resume
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="about-stats"
          >
            <div className="stat-card glass-card">
              <span className="stat-number">10+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-card glass-card">
              <span className="stat-number">50+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat-card glass-card">
              <span className="stat-number">Team</span>
              <span className="stat-label">Leadership</span>
            </div>
            <div className="stat-card glass-card">
              <span className="stat-number">Tech</span>
              <span className="stat-label">Strategy</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
