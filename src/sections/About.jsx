import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedSection } from '../components/AnimatedSection';

export function About() {
  return (
    <AnimatedSection id="about" className="bg-background text-dark relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-accent text-sm font-semibold tracking-widest uppercase mb-8 delay-100"
        >
          Our Philosophy
        </motion.p>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-3xl md:text-5xl lg:text-6xl font-medium leading-tight md:leading-snug tracking-tight text-primary mb-12"
        >
          We believe in the power of less. Less distraction, less noise, more connection to the self.
        </motion.h2>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1.5, delay: 0.4 }}
           className="w-full flex justify-center"
        >
          <div className="w-px h-24 bg-accent/30 hidden md:block" />
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
