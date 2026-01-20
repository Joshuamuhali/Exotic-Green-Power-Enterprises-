import { useEffect, useRef, useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface CountUpProps {
  end: number | string;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  startOnScroll?: boolean;
  threshold?: number;
}

export function CountUp({
  end,
  duration = 2000,
  suffix = '',
  prefix = '',
  className = '',
  startOnScroll = true,
  threshold = 0.5,
}: CountUpProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ 
    threshold, 
    triggerOnce: true 
  });
  const frameRef = useRef<number>();
  const startTimeRef = useRef<number>();

  const isNumeric = (value: number | string): value is number => {
    return typeof value === 'number';
  };

  const easeOutQuart = (t: number): number => {
    return 1 - Math.pow(1 - t, 4);
  };

  const animate = (currentTime: number) => {
    if (!startTimeRef.current) {
      startTimeRef.current = currentTime;
    }

    const progress = Math.min((currentTime - startTimeRef.current) / duration, 1);
    const easedProgress = easeOutQuart(progress);

    if (isNumeric(end)) {
      setCount(Math.floor(easedProgress * end));
    } else {
      // Handle string values like "6,000+"
      const numericValue = parseInt(end.replace(/[^0-9]/g, ''));
      const currentValue = Math.floor(easedProgress * numericValue);
      const suffix = end.replace(/[0-9,]/g, '');
      setCount(currentValue);
    }

    if (progress < 1) {
      frameRef.current = requestAnimationFrame(animate);
    }
  };

  useEffect(() => {
    if (isVisible && !hasStarted && startOnScroll) {
      setHasStarted(true);
      frameRef.current = requestAnimationFrame(animate);
    } else if (!startOnScroll && !hasStarted) {
      setHasStarted(true);
      frameRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [isVisible, hasStarted, startOnScroll]);

  // Reset when component unmounts or end value changes
  useEffect(() => {
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [end]);

  const displayValue = isNumeric(end) ? count : count;

  return (
    <div ref={ref} className={className}>
      {prefix}
      {displayValue.toLocaleString()}
      {isNumeric(end) ? suffix : end.replace(/[0-9,]/g, '')}
    </div>
  );
}
