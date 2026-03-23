import React from 'react';
import { cn } from '../utils/cn';

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children, 
  ...props 
}) {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 ease-in-out focus:outline-none disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-dark shadow hover:shadow-lg hover:-translate-y-0.5",
    secondary: "bg-accent text-white hover:bg-primary shadow hover:shadow-md",
    outline: "border border-primary text-primary hover:bg-background shadow-sm",
    ghost: "text-primary hover:bg-accent/10"
  };

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-base",
    lg: "h-14 px-8 text-lg"
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
