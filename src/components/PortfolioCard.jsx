import React from 'react';
import { motion } from 'framer-motion';
import './PortfolioCard.css';

const PortfolioCard = ({ item, onClick }) => {
  return (
    <motion.div
      className="portfolio-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10 }}
      onClick={() => onClick(item)}
    >
      <div className="card-image-container">
        <img src={item.img} alt={item.title} className="card-image" loading="lazy" />
        <div className="card-overlay">
          <div className="overlay-content">
            <h3 className="card-title">{item.title}</h3>
            <p className="card-category">{item.category}</p>
            <span className="view-details">View Details →</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioCard;
