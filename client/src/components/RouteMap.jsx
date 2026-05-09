import { useEffect, useRef, useState } from 'react';

/**
 * RouteMap
 * Renders a Google Map showing the route between pickup and dropoff.
 * Also returns distance and duration via onRouteInfo callback.
 */
export default function RouteMap({ pickup, dropoff, onRouteInfo }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const directionsRendererRef = useRef(null);
  const [mapError, setMapError] = useState(null);

  useEffect(() => {
    if (!window.google || !mapRef.current) return;

    // Init map centered on Sri Lanka
    mapInstanceRef.current = new window.google.maps.Map(mapRef.current, {
      center: { lat: 7.8731, lng: 80.7718 },
      zoom: 8,
      disableDefaultUI: true,
      zoomControl: true,
      styles: darkMapStyles
    });

    directionsRendererRef.current = new window.google.maps.DirectionsRenderer({
      suppressMarkers: false,
      polylineOptions: {
        strokeColor: '#FF6B00',
        strokeWeight: 4,
        strokeOpacity: 0.9
      }
    });

    directionsRendererRef.current.setMap(mapInstanceRef.current);
  }, []);

  useEffect(() => {
    if (!pickup || !dropoff || !mapInstanceRef.current) return;
    if (!window.google) return;

    const directionsService = new window.google.maps.DirectionsService();

    directionsService.route(
      {
        origin: { lat: pickup.lat, lng: pickup.lng },
        destination: { lat: dropoff.lat, lng: dropoff.lng },
        travelMode: window.google.maps.TravelMode.DRIVING
      },
      (result, status) => {
        if (status === 'OK') {
          directionsRendererRef.current.setDirections(result);
          const leg = result.routes[0].legs[0];
          onRouteInfo?.({
            distance: leg.distance.text,
            duration: leg.duration.text,
            distanceValue: leg.distance.value,
            durationValue: leg.duration.value
          });
          setMapError(null);
        } else {
          setMapError('Could not calculate route');
        }
      }
    );
  }, [pickup, dropoff]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-[var(--border)]"
      style={{ height: '280px' }}>
      <div ref={mapRef} className="w-full h-full" />
      {mapError && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface)] text-[var(--muted)] text-sm">
          {mapError}
        </div>
      )}
      {/* Fade overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
        style={{ background: 'linear-gradient(to top, var(--bg), transparent)' }} />
    </div>
  );
}

// Dark map style to match FareFinder's dark theme
const darkMapStyles = [
  { elementType: 'geometry', stylers: [{ color: '#1a1a1a' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#1a1a1a' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#666666' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2a2a2a' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#1a1a1a' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#333333' }] },
  { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#888888' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0d1117' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#444444' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  { featureType: 'administrative', elementType: 'geometry', stylers: [{ color: '#2a2a2a' }] },
  { featureType: 'administrative.country', elementType: 'labels.text.fill', stylers: [{ color: '#888888' }] },
  { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#aaaaaa' }] },
];
