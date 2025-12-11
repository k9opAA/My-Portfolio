import React from 'react';
import { motion } from 'framer-motion';
import './SectionTitle.css';

const SectionTitle = ({ title, subtitle, centered = true }) => {
  return (
    <motion.div 
      className={`section-title ${centered ? 'centered' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {subtitle && <span className="section-subtitle">{subtitle}</span>}
      <h2 className="section-heading">{title}</h2>
      <div className="title-underline"></div>
    </motion.div>
  );
};

export default SectionTitle;
