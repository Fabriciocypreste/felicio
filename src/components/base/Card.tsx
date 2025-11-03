
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'elevated' | 'gradient';
  hover?: boolean;
}

const Card = ({ children, className = '', variant = 'default', hover = false }: CardProps) => {
  const baseClasses = 'rounded-3xl transition-all duration-300';
  
  const variantClasses = {
    default: 'bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg',
    glass: 'bg-white/5 backdrop-blur-2xl border border-white/10 shadow-xl',
    elevated: 'bg-white/15 backdrop-blur-xl border border-white/30 shadow-2xl',
    gradient: 'bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl'
  };

  const hoverClasses = hover ? 'hover:bg-white/20 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-1' : '';

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${className} p-6`}>
      {children}
    </div>
  );
};

export default Card;
