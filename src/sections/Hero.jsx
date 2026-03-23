import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/Button';

export function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image / Video Overlay */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-dark/40 z-10" /> {/* Dark overlay for text readability */}
        <img 
          src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2620&auto=format&fit=crop" 
          alt="Yoga practitioner in calm setting"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-center">
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl mx-auto flex flex-col items-center"
        >
          <motion.h1 
            variants={item}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6"
          >
            Find Your <br/> Center.
          </motion.h1>
          <motion.p 
            variants={item}
            className="text-lg md:text-xl text-white/90 mb-10 max-w-xl font-light"
          >
            A minimal sanctuary for movement, breath, and inner peace. Designed for the modern practitioner.
          </motion.p>
          <motion.div variants={item}>
            <Button variant="secondary" size="lg" className="rounded-full px-8">
              Start Your Journey
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-px h-16 bg-white/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
