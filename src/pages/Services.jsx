import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { services } from '../data/portfolio';
import './Services.css';

const Services = () => {
  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <SectionTitle 
            subtitle="What I Offer" 
            title="My Services" 
            centered={true} 
          />
          <p className="services-intro">
            I offer comprehensive design services to help your brand stand out. 
            From concept to execution, I deliver creative solutions tailored to your needs.
          </p>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-arrow">→</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <SectionTitle 
            subtitle="How I Work" 
            title="My Design Process" 
            centered={true} 
          />
          
          <div className="process-steps">
            <motion.div
              className="process-step"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="step-number">01</div>
              <div className="step-content">
                <h4 className="step-title">Discovery & Research</h4>
                <p className="step-description">
                  Understanding your brand, goals, and target audience to create 
                  a solid foundation for the project.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="process-step"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="step-number">02</div>
              <div className="step-content">
                <h4 className="step-title">Concept & Strategy</h4>
                <p className="step-description">
                  Developing creative concepts and strategic approaches that align 
                  with your objectives.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="process-step"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="step-number">03</div>
              <div className="step-content">
                <h4 className="step-title">Design & Development</h4>
                <p className="step-description">
                  Bringing ideas to life through meticulous design work and 
                  attention to detail.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="process-step"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="step-number">04</div>
              <div className="step-content">
                <h4 className="step-title">Refinement & Delivery</h4>
                <p className="step-description">
                  Polishing the final product and ensuring everything meets your 
                  expectations before delivery.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-box glass-dark"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="cta-title">Ready to Start Your Project?</h2>
            <p className="cta-description">
              Let's collaborate and create something amazing together. 
              Get in touch to discuss your next project.
            </p>
            <motion.a
              href="/contact"
              className="cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch →
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
