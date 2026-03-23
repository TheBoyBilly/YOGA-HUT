import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function Immersive() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={containerRef} className="relative h-[80vh] md:h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0 origin-center scale-125"
      >
        <div className="absolute inset-0 bg-dark/30 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?q=80&w=2674&auto=format&fit=crop" 
          alt="Yoga Studio Interior"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Content overlays image */}
      <div className="relative z-10 text-center px-6 mix-blend-difference">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white"
        >
          Breathe. <br className="md:hidden" /> Release. <br className="md:hidden" /> Elevate.
        </motion.h2>
      </div>
    </section>
  );
}
