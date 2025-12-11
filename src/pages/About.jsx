import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { skills } from '../data/portfolio';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <SectionTitle subtitle="Get To Know Me" title="About Me" centered={true} />
          
          <div className="about-content">
            <motion.div
              className="about-image-section"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="about-image-container">
                <img
                  src="https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&h=700&fit=crop"
                  alt="About Ali"
                  className="about-image"
                />
                <div className="image-decoration"></div>
              </div>
            </motion.div>

            <motion.div
              className="about-text-section"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="about-subtitle">
                Creative Graphic Designer & UI/UX Specialist
              </h3>
              <p className="about-paragraph">
                Hello! I'm Ali, a passionate graphic designer with over 5 years of experience in 
                creating visually stunning and effective designs. I specialize in transforming ideas 
                into compelling visual narratives that resonate with audiences.
              </p>
              <p className="about-paragraph">
                My journey in design started with a love for art and creativity, which evolved into 
                a professional career spanning branding, digital design, and motion graphics. I believe 
                that great design is not just about aesthetics—it's about solving problems and creating 
                meaningful experiences.
              </p>
              <p className="about-paragraph">
                When I'm not designing, you'll find me exploring new design trends, experimenting with 
                different creative tools, and constantly pushing the boundaries of what's possible in 
                visual communication.
              </p>

              <div className="about-highlights">
                <div className="highlight-item">
                  <span className="highlight-icon">🎯</span>
                  <div>
                    <h4>Mission</h4>
                    <p>Creating impactful designs that tell stories and drive results</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">💡</span>
                  <div>
                    <h4>Vision</h4>
                    <p>Pushing creative boundaries and setting new design standards</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="skills-section">
        <div className="container">
          <SectionTitle subtitle="What I Do Best" title="My Skills" centered={true} />
          
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="skill-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="skill-header">
                  <h4 className="skill-name">{skill.name}</h4>
                  <span className="skill-percentage">{skill.percentage}%</span>
                </div>
                <div className="skill-bar-container">
                  <motion.div
                    className="skill-bar"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="experience-section">
        <div className="container">
          <SectionTitle subtitle="My Journey" title="Experience & Education" centered={true} />
          
          <div className="timeline">
            <motion.div
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">2020 - Present</span>
                <h4 className="timeline-title">Senior Graphic Designer</h4>
                <p className="timeline-company">Freelance</p>
                <p className="timeline-description">
                  Leading creative projects for diverse clients, specializing in branding, 
                  UI/UX design, and motion graphics. Delivered 150+ successful projects.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">2018 - 2020</span>
                <h4 className="timeline-title">Graphic Designer</h4>
                <p className="timeline-company">Creative Agency</p>
                <p className="timeline-description">
                  Worked on branding projects, marketing materials, and digital campaigns 
                  for national and international brands.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">2015 - 2018</span>
                <h4 className="timeline-title">Bachelor of Fine Arts</h4>
                <p className="timeline-company">Design University</p>
                <p className="timeline-description">
                  Specialized in Graphic Design and Visual Communication. Graduated with honors.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
