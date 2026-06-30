import { motion } from 'framer-motion';
import { Layout, Database, Wrench, ShieldCheck } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Layout className="category-icon" />,
      color: 'var(--accent-cyan)',
      skills: [
        { name: 'React.js', level: 95 },
        { name: 'Next.js', level: 85 },
        { name: 'JavaScript (ES6+)', level: 90 },
        { name: 'HTML5 & CSS3', level: 95 },
        { name: 'Material UI (MUI)', level: 90 },
        { name: 'Bootstrap', level: 85 }
      ]
    },
    {
      title: 'Backend & State',
      icon: <Database className="category-icon" />,
      color: 'var(--accent-indigo)',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 88 },
        { name: 'REST APIs', level: 92 },
        { name: 'Redux Toolkit', level: 85 },
        { name: 'React Hooks', level: 95 }
      ]
    },
    {
      title: 'Tools & DevOps',
      icon: <Wrench className="category-icon" />,
      color: 'var(--accent-purple)',
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'GitLab', level: 80 },
        { name: 'Postman', level: 90 },
        { name: 'Figma', level: 75 },
        { name: 'Adobe Photoshop', level: 70 }
      ]
    },
    {
      title: 'Performance & Security',
      icon: <ShieldCheck className="category-icon" />,
      color: 'var(--accent-pink)',
      skills: [
        { name: 'JWT Authentication', level: 90 },
        { name: 'API Integration', level: 92 },
        { name: 'Web Performance Optimization', level: 88 },
        { name: 'SEO-Friendly Practices', level: 85 }
      ]
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 12 }
    }
  };

  return (
    <section id="skills" className="skills-section">
      <div className="glow-spot" style={{ top: '10%', left: '25%', background: 'var(--glow-cyan)' }}></div>
      <div className="glow-spot" style={{ bottom: '10%', right: '25%', background: 'var(--glow-purple)' }}></div>

      <div className="container">
        <h2 className="section-title text-center">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <p className="subtitle">My technical stack and competencies categorized by domain.</p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="skills-grid"
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              variants={cardVariants}
              className="skills-card glass-panel"
              style={{ '--accent-color': category.color }}
            >
              <div className="skills-card-header">
                <div className="icon-wrapper" style={{ backgroundColor: `rgba(255, 255, 255, 0.05)`, color: category.color }}>
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-progress-bg">
                      <motion.div
                        className="skill-progress-bar"
                        style={{ background: `linear-gradient(90deg, ${category.color}, var(--accent-indigo))` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
