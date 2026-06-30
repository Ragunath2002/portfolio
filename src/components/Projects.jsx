import { motion } from 'framer-motion';
import { ExternalLink, BarChart3, ShieldCheck, Clock, Zap } from 'lucide-react';
import { GithubIcon } from './CustomIcons';

export default function Projects() {
  const projects = [
    {
      title: 'Train Performance Analytics',
      description: 'An interactive analytics dashboard visualizing train metrics. Designed dynamic timesheet forms and high-performance graphs representing critical real-time indicators.',
      icon: <BarChart3 size={24} />,
      tech: ['React.js', 'Node.js', 'Express', 'Chart.js', 'CSS Grid'],
      github: 'https://github.com/Ragunath2002/',
      link: '#',
      color: 'var(--accent-cyan)'
    },
    {
      title: 'Secure Multi-User Auth Platform',
      description: 'A robust full-stack authentication system supporting role-based access control, secure REST APIs, custom routing middlewares, and state management.',
      icon: <ShieldCheck size={24} />,
      tech: ['MERN Stack', 'JWT', 'Redux', 'REST APIs', 'Node.js'],
      github: 'https://github.com/Ragunath2002/',
      link: '#',
      color: 'var(--accent-indigo)'
    },
    {
      title: 'Dynamic Timesheet System',
      description: 'An enterprise-grade workflow tool featuring dynamic form validation, reusable components, and smooth data integrations for employee timesheets.',
      icon: <Clock size={24} />,
      tech: ['React.js', 'Material UI', 'Express.js', 'State Hooks'],
      github: 'https://github.com/Ragunath2002/',
      link: '#',
      color: 'var(--accent-purple)'
    },
    {
      title: 'Next.js SEO & Performance Portal',
      description: 'A lightweight and responsive landing platform optimized for web search visibility. Implemented semantic tags, CSS optimizations, and lazy loading.',
      icon: <Zap size={24} />,
      tech: ['Next.js', 'CSS Modules', 'SEO Schema', 'Lighthouse Opt'],
      github: 'https://github.com/Ragunath2002/',
      link: '#',
      color: 'var(--accent-pink)'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 85, damping: 14 }
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="glow-spot" style={{ top: '20%', left: '5%', background: 'var(--glow-purple)' }}></div>
      <div className="glow-spot" style={{ bottom: '25%', right: '5%', background: 'var(--glow-cyan)' }}></div>

      <div className="container">
        <h2 className="section-title text-center">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="subtitle">A selection of platforms and products I have designed and engineered.</p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="projects-grid"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="project-card glass-panel"
              style={{ '--project-accent': project.color }}
            >
              <div className="project-card-glow"></div>
              
              <div className="project-header">
                <div className="project-icon-wrapper" style={{ color: project.color }}>
                  {project.icon}
                </div>
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-icon"
                    aria-label="GitHub Repository"
                  >
                    <GithubIcon size={18} />
                  </a>
                  <a
                    href={project.link}
                    className="project-link-icon"
                    aria-label="Live Demo"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>

              <div className="project-footer">
                <div className="project-tags">
                  {project.tech.map((techItem, techIndex) => (
                    <span key={techIndex} className="project-tag">
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
