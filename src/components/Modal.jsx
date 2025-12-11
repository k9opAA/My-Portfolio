import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Modal.css';

const Modal = ({ isOpen, onClose, item }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="modal-container"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 25 }}
          >
            <div className="modal-content glass-dark">
              <button className="modal-close" onClick={onClose}>
                ✕
              </button>
              
              <div className="modal-image-container">
                <img src={item.img} alt={item.title} className="modal-image" />
              </div>
              
              <div className="modal-info">
                <span className="modal-category">{item.category}</span>
                <h2 className="modal-title">{item.title}</h2>
                <p className="modal-description">{item.description}</p>
                
                <div className="modal-tags">
                  <span className="tag">Creative Design</span>
                  <span className="tag">Professional</span>
                  <span className="tag">High Quality</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Modal;
