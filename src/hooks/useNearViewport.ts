import { useEffect, useState, type RefObject } from 'react';

/** Initialize expensive effects once, shortly before their section is visible. */
export function useNearViewport(ref: RefObject<HTMLElement | null>, rootMargin = '600px') {
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, rootMargin]);
  return nearby;
}
