import { ReactNode, useEffect, useRef } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface ScrollAnimatedProps {
  children: ReactNode;
  animation?: 'fade-up' | 'fade-left' | 'fade-right' | 'scale' | 'custom';
  className?: string;
  delay?: number;
  threshold?: number;
  triggerOnce?: boolean;
}

export function ScrollAnimated({
  children,
  animation = 'fade-up',
  className = '',
  delay = 0,
  threshold = 0.1,
  triggerOnce = true,
}: ScrollAnimatedProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ threshold, triggerOnce });

  const getAnimationClass = () => {
    switch (animation) {
      case 'fade-up':
        return 'scroll-animate';
      case 'fade-left':
        return 'scroll-animate-left';
      case 'fade-right':
        return 'scroll-animate-right';
      case 'scale':
        return 'scroll-animate-scale';
      case 'custom':
        return '';
      default:
        return 'scroll-animate';
    }
  };

  const delayStyle = delay > 0 ? { transitionDelay: `${delay}ms` } : {};

  return (
    <div
      ref={ref}
      className={`${getAnimationClass()} ${isVisible ? 'visible' : ''} ${className}`}
      style={delayStyle}
    >
      {children}
    </div>
  );
}

// Staggered animation component for lists
interface ScrollAnimatedStaggerProps {
  children: ReactNode[];
  className?: string;
  staggerDelay?: number;
  animation?: 'fade-up' | 'fade-left' | 'fade-right' | 'scale';
  threshold?: number;
}

export function ScrollAnimatedStagger({
  children,
  className = '',
  staggerDelay = 100,
  animation = 'fade-up',
  threshold = 0.1,
}: ScrollAnimatedStaggerProps) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <ScrollAnimated
          key={index}
          animation={animation}
          delay={index * staggerDelay}
          threshold={threshold}
        >
          {child}
        </ScrollAnimated>
      ))}
    </div>
  );
}
