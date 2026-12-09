import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { CLINIC_LOCATION } from '../config/contact';

const ClinicMap = lazy(() => import('./ClinicLocationMap').then(m => ({ default: m.ClinicLocationMap })));

function MapPlaceholder() {
  return <div className="flex h-full flex-col items-center justify-center bg-[#EEE8DE] px-6 text-center text-[#4B503F]">
    <p className="font-serif text-sm">{CLINIC_LOCATION.addressLine1}</p>
    <p className="mt-0.5 text-xs">{CLINIC_LOCATION.addressLine2}</p>
  </div>;
}

export function DeferredClinicMap({ onResolvedDirectionsTarget }: {
  onResolvedDirectionsTarget: (target: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  const hasKey = Boolean(import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim()) && CLINIC_LOCATION.mapsQuery.length > 0;

  useEffect(() => {
    if (!hasKey || !ref.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin: '600px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasKey]);

  return <div ref={ref} className="h-full w-full">
    {hasKey && nearby ? <Suspense fallback={<MapPlaceholder />}>
      <ClinicMap onResolvedDirectionsTarget={onResolvedDirectionsTarget} />
    </Suspense> : <MapPlaceholder />}
  </div>;
}
