import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import PortfolioCard from '../components/PortfolioCard';
import Modal from '../components/Modal';
import { portfolioData } from '../data/portfolio';
import './Portfolio.css';

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    'All',
    'Graphics Design',
    'Poster & Banner',
    'Logo & Branding',
    'Leaflet / Business Card',
    'Video Editing & Motion Graphics',
    'UI/UX (Figma Work)'
  ];

  const filteredProjects = activeCategory === 'All'
    ? portfolioData
    : portfolioData.filter(item => item.category === activeCategory);

  const handleCardClick = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedItem(null), 300);
  };

  return (
    <div className="portfolio-page">
      <section className="portfolio-hero">
        <div className="container">
          <SectionTitle 
            subtitle="My Creative Work" 
            title="Portfolio" 
            centered={true} 
          />
          <p className="portfolio-intro">
            Explore my collection of creative projects spanning branding, digital design, 
            motion graphics, and UI/UX. Each project represents a unique challenge and 
            a creative solution.
          </p>
        </div>
      </section>

      <section className="portfolio-gallery">
        <div className="container">
          {/* Category Filter Tabs */}
          <div className="category-filter">
            {categories.map((category) => (
              <motion.button
                key={category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>

          {/* Projects Grid */}
          <motion.div
            className="projects-grid"
            layout
          >
            {filteredProjects.map((item) => (
              <PortfolioCard
                key={item.id}
                item={item}
                onClick={handleCardClick}
              />
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              className="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p>No projects found in this category.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        item={selectedItem}
      />
    </div>
  );
};

export default Portfolio;
