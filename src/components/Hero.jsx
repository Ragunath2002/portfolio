import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './CustomIcons';

const roles = ['Full Stack Developer', 'MERN Stack Expert', 'React Specialist', 'Web Optimizer'];

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseTime = 2000;

  useEffect(() => {
    let timer;
    const currentRole = roles[roleIndex];

    timer = setTimeout(() => {
      if (isDeleting) {
        if (typedText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
          setTypedText(currentRole.substring(0, typedText.length - 1));
        }
      } else {
        if (typedText === currentRole) {
          setIsDeleting(true);
        } else {
          setTypedText(currentRole.substring(0, typedText.length + 1));
        }
      }
    }, isDeleting ? (typedText === '' ? 0 : deletingSpeed) : (typedText === currentRole ? pauseTime : typingSpeed));

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section id="home" className="hero-section">
      {/* Decorative Glow Spots */}
      <div className="glow-spot" style={{ top: '10%', left: '15%', background: 'var(--accent-purple)' }}></div>
      <div className="glow-spot" style={{ bottom: '20%', right: '15%', background: 'var(--accent-cyan)' }}></div>

      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="hero-content"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="hero-badge glass-panel">
            <Terminal size={16} className="badge-icon" />
            <span>Open for new opportunities</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={itemVariants} className="hero-title">
            Hi, I'm <br className='d-block d-md-none' /> <span className="gradient-text">RAGUNATH K G</span>
          </motion.h1>

          {/* Typing Effect */}
          <motion.h2 variants={itemVariants} className="hero-subtitle-typed">
            A passionate <span className="typed-cursor-wrapper">{typedText}<span className="cursor">|</span></span>
          </motion.h2>

          {/* Summary */}
          <motion.p variants={itemVariants} className="hero-description">
            Results-driven and detail-oriented Full stack Developer with hands-on experience in designing and implementing innovative, user-friendly web applications. Passionate about learning emerging technologies and collaborating with cross-functional teams to deliver scalable web solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="hero-ctas">
            <button onClick={() => scrollToSection('projects')} className="btn btn-primary">
              View My Work <ArrowRight size={18} />
            </button>
            <button onClick={() => scrollToSection('contact')} className="btn btn-secondary">
              Let's Talk
            </button>
          </motion.div>

          {/* Socials */}
          <motion.div variants={itemVariants} className="hero-socials">
            <a
              href="https://github.com/Ragunath2002/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={22} />
            </a>
            <a
              href="https://linkedin.com/in/ragu-nath-990b93235/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={22} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
