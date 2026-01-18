import { motion } from 'framer-motion';
import { skillsData } from '../../data/skills';
import './Skills.css';

const Skills = () => {
  return (
    <section id="skills" className="section-padding skills-section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title gradient-text">Strategic Tech Stack</h2>
          <div className="section-line"></div>
        </motion.div>

        <div className="skills-grid">
          {skillsData.map((category, index) => (
            <motion.div 
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="skill-category glass-card"
            >
              <h3 className="category-title">{category.category}</h3>
              <div className="skill-tags">
                {category.items.map((skill) => (
                  <motion.span 
                    key={skill.name} 
                    className="skill-tag"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
