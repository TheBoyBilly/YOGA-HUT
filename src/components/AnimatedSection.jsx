import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export function AnimatedSection({ 
  children, 
  className,
  id,
  delay = 0,
  ...props 
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      className={cn("w-full py-20 md:py-32", className)}
      {...props}
    >
      {children}
    </motion.section>
  );
}
