import { useCallback, useEffect, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import { CLINIC_LOCATION } from '../config/contact';

interface ClinicLocationMapProps {
  onResolvedDirectionsTarget?: (target: string) => void;
}

interface ResolvedPlace {
  position: { lat: number; lng: number };
  formattedAddress: string;
}

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();

function dispatchQuotaExceeded() {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
}

function ClinicMarkerWithInfo({ place }: { place: ResolvedPlace }) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);

  const handleCloseInfo = useCallback(() => setInfoOpen(false), []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.position}
        title={CLINIC_LOCATION.doctorName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#5F6251"
          borderColor="#D1904A"
          glyphColor="#F6F2E9"
          scale={1.08}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={220}
          onCloseClick={handleCloseInfo}
        >
          <div className="px-0.5 py-0.5 font-sans text-[#303329]">
            <p className="font-serif text-[13.5px] font-medium leading-snug text-[#5F6251]">
              {CLINIC_LOCATION.doctorName}
            </p>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-[#5F6251]">
              {place.formattedAddress}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function ResolvedClinicMap({
  onResolvedDirectionsTarget,
}: ClinicLocationMapProps) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [lookupDone, setLookupDone] = useState(false);

  useEffect(() => {
    if (!placesLib) return;

    let cancelled = false;

    const resolveClinicLocation = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: CLINIC_LOCATION.mapsQuery,
          fields: ['location', 'formattedAddress', 'displayName'],
          language: 'pt-BR',
          region: 'BR',
          maxResultCount: 1,
        });

        if (cancelled) return;

        const match = places?.[0];
        if (match?.location) {
          const lat =
            typeof match.location.lat === 'function'
              ? match.location.lat()
              : Number(match.location.lat);
          const lng =
            typeof match.location.lng === 'function'
              ? match.location.lng()
              : Number(match.location.lng);

          if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
            const formattedAddress =
              match.formattedAddress || CLINIC_LOCATION.mapsQuery;
            setResolvedPlace({
              position: { lat, lng },
              formattedAddress,
            });
            onResolvedDirectionsTarget?.(formattedAddress);
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('429')
        ) {
          dispatchQuotaExceeded();
        }
      } finally {
        if (!cancelled) {
          setLookupDone(true);
        }
      }
    };

    resolveClinicLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, onResolvedDirectionsTarget]);

  if (
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#EEE8DE] px-6 text-center text-[#4B503F]">
        <MapPin className="h-5 w-5 text-[#5F6251]" aria-hidden="true" />
        <p className="mt-2 font-serif text-sm text-[#303329]">
          Mapa indisponível no momento
        </p>
        <p className="mt-1 max-w-[26ch] font-sans text-xs leading-relaxed text-[#5F6251]">
          Use o botão “Consultar local de atendimento” abaixo para abrir a rota diretamente no
          Google Maps.
        </p>
      </div>
    );
  }

  if (!resolvedPlace) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#EEE8DE] px-6 text-center text-[#4B503F]">
        <MapPin className="h-5 w-5 text-[#5F6251]" aria-hidden="true" />
        <p className="mt-2 font-serif text-sm text-[#303329]">
          {lookupDone
            ? CLINIC_LOCATION.addressLine1
            : 'Carregando mapa da localização…'}
        </p>
        <p className="mt-0.5 font-sans text-xs text-[#5F6251]">
          {CLINIC_LOCATION.addressLine2}
        </p>
      </div>
    );
  }

  return (
    <div className="h-full w-full [filter:saturate(0.42)_sepia(0.14)_contrast(0.96)_brightness(1.01)] transition-[filter] duration-300 hover:[filter:saturate(0.68)_sepia(0.08)_contrast(0.98)]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={resolvedPlace.position}
        defaultZoom={16}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={false}
        zoomControl={true}
        clickableIcons={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <ClinicMarkerWithInfo place={resolvedPlace} />
      </GoogleMap>
    </div>
  );
}

export function ClinicLocationMap({
  onResolvedDirectionsTarget,
}: ClinicLocationMapProps) {
  if (!MAPS_API_KEY) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#EEE8DE] px-6 text-center text-[#4B503F]">
        <MapPin className="h-5 w-5 text-[#5F6251]" aria-hidden="true" />
        <p className="mt-2 font-serif text-sm text-[#303329]">
          {CLINIC_LOCATION.addressLine1}
        </p>
        <p className="mt-0.5 font-sans text-xs text-[#5F6251]">
          {CLINIC_LOCATION.addressLine2}
        </p>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['places', 'marker']}
      language="pt-BR"
      region="BR"
    >
      <ResolvedClinicMap
        onResolvedDirectionsTarget={onResolvedDirectionsTarget}
      />
    </APIProvider>
  );
}
