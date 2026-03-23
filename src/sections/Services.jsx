import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedSection } from '../components/AnimatedSection';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Yoga Classes',
    description: 'Vinyasa, Hatha, and Yin practices designed to build strength, flexibility, and mindfulness.',
    image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2000&auto=format&fit=crop'
  },
  {
    title: 'Personal Training',
    description: 'One-on-one sessions tailored to your unique anatomical needs and wellness goals.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2670&auto=format&fit=crop'
  },
  {
    title: 'Meditation Sessions',
    description: 'Guided practices to help you cultivate stillness, reduce anxiety, and find clarity.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2661&auto=format&fit=crop'
  }
];

export function Services() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <AnimatedSection id="services" className="bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16 md:mb-24 md:flex items-end justify-between">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-primary mb-6">
              Curated Practices
            </h2>
            <p className="text-lg text-dark/70">
              Discover our core offerings, each designed to bring you profound balance and vitality.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-primary font-medium hover:text-accent transition-colors group mt-6 md:mt-0">
            View Schedule <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              variants={itemVars}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-2xl mb-6 aspect-[4/5] md:aspect-[3/4] bg-background/50 relative">
                <div className="absolute inset-0 bg-dark/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <motion.img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <h3 className="text-2xl font-semibold text-primary mb-3">
                {service.title}
              </h3>
              <p className="text-dark/70 leading-relaxed mb-4">
                {service.description}
              </p>
              <span className="inline-block h-px w-12 bg-accent group-hover:w-full transition-all duration-500 ease-out" />
            </motion.div>
          ))}
        </motion.div>
        
        <button className="md:hidden mt-12 flex items-center gap-2 text-primary font-medium hover:text-accent transition-colors group">
          View Schedule <ArrowRight size={18} className="translate-y-[1px]" />
        </button>
      </div>
    </AnimatedSection>
  );
}
