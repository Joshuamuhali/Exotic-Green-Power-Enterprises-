import { LucideIcon } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface AnimatedIconProps {
  icon: LucideIcon;
  className?: string;
  animationType?: 'bounce' | 'pulse' | 'rotate' | 'scale';
  delay?: number;
  threshold?: number;
}

export function AnimatedIcon({
  icon: Icon,
  className = '',
  animationType = 'bounce',
  delay = 0,
  threshold = 0.5,
}: AnimatedIconProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ 
    threshold, 
    triggerOnce: true 
  });

  const getAnimationClass = () => {
    if (!isVisible) return '';
    
    switch (animationType) {
      case 'bounce':
        return 'animate-bounce-in';
      case 'pulse':
        return 'animate-pulse-in';
      case 'rotate':
        return 'animate-rotate-in';
      case 'scale':
        return 'animate-scale-in';
      default:
        return 'animate-bounce-in';
    }
  };

  const delayStyle = delay > 0 ? { animationDelay: `${delay}ms` } : {};

  return (
    <div 
      ref={ref} 
      className={`${getAnimationClass()} ${className}`}
      style={delayStyle}
    >
      <Icon className="w-full h-full" />
    </div>
  );
}
