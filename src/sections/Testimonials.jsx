import React from 'react';
import { AnimatedSection } from '../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Yoga Hut has completely transformed my relationship with my body and mind. The space is a true sanctuary.",
    author: "Elena R.",
    role: "Member since 2022"
  },
  {
    quote: "The personalized attention in every class ensures that I'm always growing safely in my practice.",
    author: "Marcus T.",
    role: "Private Client"
  }
];

export function Testimonials() {
  return (
    <AnimatedSection id="testimonials" className="bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-primary mb-6">
            Words from Our Community
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {testimonials.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 + 0.3, duration: 0.8 }}
              className="bg-white p-8 md:p-12 rounded-3xl shadow-sm relative group hover:shadow-md transition-shadow"
            >
              <Quote size={40} className="text-accent/20 absolute top-8 left-8" />
              <div className="relative z-10 pt-6">
                <p className="text-xl md:text-2xl leading-relaxed text-dark mb-8 font-medium">
                  "{item.quote}"
                </p>
                <div>
                  <h4 className="font-semibold text-primary">{item.author}</h4>
                  <p className="text-sm text-dark/50">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
