import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, ChevronDown, ChevronUp } from 'lucide-react';

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState(0); // Default to expanding the current role

  const experiences = [
    {
      company: 'Kazh fintech',
      period: 'April 2025 - May 2026',
      role: 'Full Stack Developer',
      highlights: [
        'Worked on MERN stack projects, gaining hands-on experience in full-stack application development.',
        'Built secure REST APIs with JWT-based authentication, middleware handling, and role-based access control.',
        'Built a secure multi-user authentication platform to support different roles.',
        'Designed dynamic timesheet forms and interactive graphs visualizing train speed, braking efficiency, and pilot performance.',
        'Led React and Node integration across modules; ensured responsiveness and cross-platform compatibility.'
      ]
    },
    {
      company: 'Alpharive Tech',
      period: 'September 2024 - February 2025',
      role: 'Front End Developer',
      highlights: [
        'Worked on React projects, gaining experience in component-based development.',
        'Assisted in debugging and fixing UI issues to improve user experience.',
        'Developed 10+ reusable components using React and MUI, improving design consistency.'
      ]
    },
    {
      company: 'Wealwin technologies',
      period: 'June 2022 - May 2024',
      role: 'Front End Developer',
      highlights: [
        'Designed and developed reusable UI components in React, improving maintainability and scalability.',
        'Built visually appealing and responsive interfaces using HTML, CSS, and JavaScript, ensuring cross-browser compatibility and smooth performance across devices.',
        'Collaborated with UI/UX teams to convert wireframes and prototypes into accessible, user-centric applications.',
        'Utilized Git and version-control platforms (GitHub, GitLab) for efficient code collaboration and deployment workflows.',
        'Implemented SEO-friendly front-end practices to enhance page performance and search visibility.'
      ]
    }
  ];

  const handleToggle = (index) => {
    setExpandedIndex(expandedIndex === index ? -1 : index);
  };

  return (
    <section id="experience" className="experience-section">
      <div className="glow-spot" style={{ top: '30%', right: '10%', background: 'var(--glow-purple)' }}></div>
      <div className="glow-spot" style={{ bottom: '20%', left: '5%', background: 'var(--glow-cyan)' }}></div>

      <div className="container">
        <h2 className="section-title text-center">
          Professional <span className="gradient-text">Journey</span>
        </h2>
        <p className="subtitle">My career timeline and achievements in software engineering.</p>

        <div className="timeline-container">
          <div className="timeline-line"></div>

          {experiences.map((exp, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`timeline-item ${isExpanded ? 'active' : ''}`}
              >
                {/* Timeline Node */}
                <div className="timeline-badge-wrapper">
                  <div className={`timeline-badge ${isExpanded ? 'active' : ''}`}>
                    <Briefcase size={18} />
                  </div>
                </div>

                {/* Timeline Card */}
                <div
                  className="timeline-card glass-panel"
                  onClick={() => handleToggle(index)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="card-header-flex">
                    <div>
                      <span className="card-role">{exp.role}</span>
                      <h3 className="card-company">{exp.company}</h3>
                    </div>
                    <div className="card-meta">
                      <div className="card-date-badge">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="collapse-toggle-icon">
                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="card-highlights-wrapper"
                      >
                        <ul className="card-highlights">
                          {exp.highlights.map((highlight, hIndex) => (
                            <li key={hIndex} className="highlight-item">
                              <span className="bullet"></span>
                              <span className="highlight-text">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
