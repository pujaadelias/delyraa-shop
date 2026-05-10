import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onFinish }) => {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Show text after hearts unite (around 1.5s)
    const textTimer = setTimeout(() => setShowText(true), 1200);
    // Finish loading after animation (around 3s)
    const finishTimer = setTimeout(() => onFinish(), 3500);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="relative flex items-center justify-center">
        
        {/* Left Half Heart */}
        <motion.div
          initial={{ x: -200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20"
        >
          <svg width="80" height="140" viewBox="0 0 80 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M80 140C80 140 0 110 0 70C0 30 40 0 80 40" 
              fill="#F87191" 
              className="drop-shadow-[0_0_15px_rgba(248,113,145,0.3)]"
            />
          </svg>
        </motion.div>

        {/* Right Half Heart */}
        <motion.div
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20"
        >
          <svg width="80" height="140" viewBox="0 0 80 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M0 140C0 140 80 110 80 70C80 30 40 0 0 40" 
              fill="#F87191" 
              className="drop-shadow-[0_0_15px_rgba(248,113,145,0.3)]"
            />
          </svg>
        </motion.div>

        {/* Uniting Glow Effect */}
        <AnimatePresence>
          {showText && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 2, opacity: 0.4 }}
              exit={{ scale: 3, opacity: 0 }}
              className="absolute w-40 h-40 bg-delyraa-pink-300 rounded-full blur-[60px] z-10"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Brand Text */}
      <div className="h-12 mt-8 overflow-hidden">
        <AnimatePresence>
          {showText && (
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl font-bold tracking-[0.2em] text-delyraa-pink-500 font-playfair uppercase"
            >
              Delyraa
            </motion.h1>
          )}
        </AnimatePresence>
      </div>

      {/* Background Decorative Circles */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.1, 0.3]
        }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute -top-20 -left-20 w-80 h-80 bg-delyraa-pink-50 rounded-full blur-[100px]"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.1, 0.2]
        }}
        transition={{ repeat: Infinity, duration: 5, delay: 1 }}
        className="absolute -bottom-20 -right-20 w-96 h-96 bg-delyraa-lavender-50 rounded-full blur-[120px]"
      />
    </motion.div>
  );
};

export default LoadingScreen;
