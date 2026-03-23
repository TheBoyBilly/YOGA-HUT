import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-dark text-white/80 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-2 space-y-6">
          <h3 className="text-2xl font-bold text-white tracking-tight">YOGA HUT</h3>
          <p className="max-w-sm text-white/60 text-sm leading-relaxed">
            A sanctuary for movement, breath, and inner peace. Designed for the modern practitioner seeking luxury and calm.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
          </div>
        </div>

        {/* Links Group 1 */}
        <div className="space-y-6">
          <h4 className="text-white font-medium">Explore</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#about" className="hover:text-white transition-colors">Philosophy</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Classes</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Private Sessions</a></li>
            <li><a href="#testimonials" className="hover:text-white transition-colors">Stories</a></li>
          </ul>
        </div>

        {/* Links Group 2 */}
        <div className="space-y-6">
          <h4 className="text-white font-medium">Connect</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
          </ul>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-white/40">
        <p>&copy; {new Date().getFullYear()} YOGA HUT. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed for tranquility.</p>
      </div>
    </footer>
  );
}
