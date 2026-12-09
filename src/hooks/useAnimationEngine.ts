import { useEffect, useState } from 'react';
import { loadAnimationEngine } from '../lib/animationEngine';

export function useAnimationEngine(enabled: boolean) {
  const [engine, setEngine] = useState<Awaited<ReturnType<typeof loadAnimationEngine>> | null>(null);
  useEffect(() => {
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let disposed = false;
    void loadAnimationEngine().then(result => {
      if (!disposed) setEngine(result);
    });
    return () => { disposed = true; };
  }, [enabled]);
  return engine;
}
