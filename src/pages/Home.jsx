import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-container">
          {/* Designer Profile - Center */}
          <motion.div
            className="hero-profile-center"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="profile-image-wrapper">
              <div className="profile-glow-ring"></div>
              <div className="profile-glow-ring-2"></div>
              <div className="profile-bg-circle"></div>
              <img
                src={`${process.env.PUBLIC_URL}/assets/model.png`}
                alt="Ali - Graphic Designer"
                className="profile-image"
              />
              <div className="profile-status">
                <span className="status-dot"></span>
                <span className="status-text">Available for work</span>
              </div>
            </div>
            
            <motion.div
              className="profile-info"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h1 className="profile-name">
                Ali <span className="gradient-text">Azgor</span>
              </h1>
              <p className="profile-title">Creative Graphic Designer</p>
              <div className="profile-badges">
                <span className="badge">🎨 Designer</span>
                <span className="badge">✨ Creative</span>
                <span className="badge">🚀 Innovator</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Left Content */}
          <motion.div
            className="hero-content hero-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.span
              className="hero-greeting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Hi There! 👋
            </motion.span>

            <motion.h2
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              Transforming Ideas Into
              <span className="gradient-text"> Visual Stories</span>
            </motion.h2>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              Specializing in graphic design, branding, and digital creativity that makes an impact.
            </motion.p>

            <motion.div
              className="hero-stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <div className="stat">
                <h3 className="stat-number">5+</h3>
                <p className="stat-label">Years</p>
              </div>
              <div className="stat">
                <h3 className="stat-number">200+</h3>
                <p className="stat-label">Projects</p>
              </div>
              <div className="stat">
                <h3 className="stat-number">150+</h3>
                <p className="stat-label">Clients</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="hero-content hero-right"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div
              className="expertise-list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <div className="expertise-item">
                <span className="expertise-icon">🎨</span>
                <div>
                  <h4>Graphic Design</h4>
                  <p>Posters, Banners & Branding</p>
                </div>
              </div>
              <div className="expertise-item">
                <span className="expertise-icon">🖥️</span>
                <div>
                  <h4>UI/UX Design</h4>
                  <p>Figma & Web Interfaces</p>
                </div>
              </div>
              <div className="expertise-item">
                <span className="expertise-icon">🎬</span>
                <div>
                  <h4>Motion Graphics</h4>
                  <p>Video Editing & Animation</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <Button onClick={() => navigate('/portfolio')}>
                View Portfolio
              </Button>
              <Button variant="outline" onClick={() => navigate('/contact')}>
                Contact Me
              </Button>
            </motion.div>
          </motion.div>
        </div>

        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <p>Scroll Down</p>
        </div>
      </section>

      {/* Featured Work Preview Section */}
      <section className="featured-preview">
        <div className="container">
          <motion.div
            className="preview-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="preview-title">
              Creating <span className="gradient-text">Beautiful Designs</span>
            </h2>
            <p className="preview-text">
              From branding to digital experiences, I help businesses stand out with creative solutions
              that make an impact.
            </p>
            <Button onClick={() => navigate('/about')}>
              Learn More About Me
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
