import { motion } from 'framer-motion';
import { experienceData } from '../../data/experience';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="section-padding experience-section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title gradient-text">Work Experience</h2>
          <div className="section-line"></div>
        </motion.div>

        <div className="timeline">
          {experienceData.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="timeline-content glass-card">
                <div className="timeline-date">{item.period}</div>
                <h3 className="company-name">{item.company}</h3>
                <h4 className="role-title">{item.role}</h4>
                <p className="location">{item.location}</p>
                <ul className="description-list">
                  {item.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
