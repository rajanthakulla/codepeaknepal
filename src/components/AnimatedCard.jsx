import React from 'react';
import { motion } from 'framer-motion';

const AnimatedCard = ({ children, className = '', delay = 0, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ 
        y: -15, 
        boxShadow: '0 30px 60px rgba(59, 130, 246, 0.3)',
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.98 }}
      className={`rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group ${className}`}
      {...props}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-cyan-500/0 to-blue-600/0 group-hover:from-blue-600/5 group-hover:via-cyan-500/10 group-hover:to-blue-600/5 transition-all duration-300 pointer-events-none"></div>
      
      {/* Shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-500 pointer-events-none"></div>
      
      {children}
    </motion.div>
  );
};

export default AnimatedCard;
