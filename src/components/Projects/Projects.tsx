import { motion } from 'framer-motion';
import { projectsData } from '../../data/projects';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="section-padding projects-section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <div className="mono-label">03. ARCHIVE</div>
          <h2 className="section-title">Selected Works</h2>
        </motion.div>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="project-card"
            >
              <div className="card-header">
                <span className="folder-icon">📁</span>
                <span className="mono category-tag">{project.category}</span>
              </div>
              
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-tech mono">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
              
              {/* <a href={project.link} className="project-link mono">
                view_case_study()
              </a> */}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
