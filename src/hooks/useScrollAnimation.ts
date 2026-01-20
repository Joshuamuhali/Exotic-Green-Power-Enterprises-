import { useEffect, useRef, useState } from 'react';

interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export function useScrollAnimation<T extends HTMLElement>(
  options: ScrollAnimationOptions = {}
) {
  const { threshold = 0.1, rootMargin = '0px', triggerOnce = true } = options;
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isVisible };
}

export function useScrollAnimationMultiple<T extends HTMLElement>(
  options: ScrollAnimationOptions = {}
) {
  const { threshold = 0.1, rootMargin = '0px', triggerOnce = true } = options;
  const [visibleElements, setVisibleElements] = useState<Set<string>>(new Set());
  const refs = useRef<Map<string, T>>(new Map());

  const observeElement = (id: string, element: T) => {
    refs.current.set(id, element);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as T;
          const id = Array.from(refs.current.entries()).find(
            ([_, el]) => el === element
          )?.[0];

          if (id) {
            setVisibleElements((prev) => {
              const newSet = new Set(prev);
              if (entry.isIntersecting) {
                newSet.add(id);
                if (triggerOnce) {
                  observer.unobserve(element);
                }
              } else if (!triggerOnce) {
                newSet.delete(id);
              }
              return newSet;
            });
          }
        });
      },
      { threshold, rootMargin }
    );

    // Observe all current elements
    refs.current.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      refs.current.forEach((element) => {
        observer.unobserve(element);
      });
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { observeElement, visibleElements };
}
