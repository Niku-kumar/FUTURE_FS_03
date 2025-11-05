import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Car } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Cab locations (sample data)
const cabLocations = [
  { id: 1, lng: -74.006, lat: 40.7128, driver: 'Mike', rating: 4.8 },
  { id: 2, lng: -73.995, lat: 40.7228, driver: 'Sarah', rating: 4.9 },
  { id: 3, lng: -74.015, lat: 40.7028, driver: 'John', rating: 4.7 },
  { id: 4, lng: -73.985, lat: 40.7328, driver: 'Emma', rating: 4.8 },
  { id: 5, lng: -74.025, lat: 40.6928, driver: 'Alex', rating: 4.9 },
];

const MapView = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState('');
  const [isTokenSet, setIsTokenSet] = useState(false);
  const markersRef = useRef<mapboxgl.Marker[]>([]);

  useEffect(() => {
    if (!mapContainer.current || !isTokenSet || !mapboxToken) return;

    mapboxgl.accessToken = mapboxToken;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [-74.006, 40.7128], // New York
      zoom: 12,
      pitch: 45,
    });

    map.current.addControl(
      new mapboxgl.NavigationControl({ visualizePitch: true }),
      'top-right'
    );

    map.current.scrollZoom.disable();

    // Add cab markers with animation
    cabLocations.forEach((cab, index) => {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'cab-marker';
        el.innerHTML = `
          <div class="bg-primary text-primary-foreground rounded-full p-3 shadow-lg hover:scale-110 transition-transform cursor-pointer animate-bounce">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
              <circle cx="7" cy="17" r="2"/>
              <path d="M9 17h6"/>
              <circle cx="17" cy="17" r="2"/>
            </svg>
          </div>
        `;

        const marker = new mapboxgl.Marker(el)
          .setLngLat([cab.lng, cab.lat])
          .setPopup(
            new mapboxgl.Popup({ offset: 25 }).setHTML(
              `<div class="p-2">
                <p class="font-semibold">${cab.driver}</p>
                <p class="text-sm text-muted-foreground">Rating: ${cab.rating} ⭐</p>
              </div>`
            )
          )
          .addTo(map.current!);

        markersRef.current.push(marker);
      }, index * 200);
    });

    return () => {
      markersRef.current.forEach(marker => marker.remove());
      markersRef.current = [];
      map.current?.remove();
    };
  }, [isTokenSet, mapboxToken]);

  const handleTokenSubmit = () => {
    if (mapboxToken.trim()) {
      setIsTokenSet(true);
    }
  };

  if (!isTokenSet) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-hero p-8">
        <div className="max-w-md w-full bg-card rounded-lg shadow-xl p-8 animate-slide-up">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-primary/10 p-4 rounded-full">
              <Car className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-center mb-2">Enter Mapbox Token</h3>
          <p className="text-muted-foreground text-center mb-6">
            Get your free token from{' '}
            <a
              href="https://mapbox.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              mapbox.com
            </a>
          </p>
          <div className="space-y-4">
            <div>
              <Label htmlFor="token">Mapbox Public Token</Label>
              <Input
                id="token"
                type="text"
                placeholder="pk.eyJ1..."
                value={mapboxToken}
                onChange={(e) => setMapboxToken(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleTokenSubmit()}
              />
            </div>
            <button
              onClick={handleTokenSubmit}
              className="w-full bg-gradient-primary text-primary-foreground font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
              Load Map
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="absolute inset-0 rounded-lg shadow-2xl overflow-hidden" />
      <div className="absolute bottom-6 left-6 bg-card/95 backdrop-blur-sm rounded-lg shadow-lg p-4 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-full">
            <Car className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="font-semibold">{cabLocations.length} Cabs Nearby</p>
            <p className="text-sm text-muted-foreground">Click markers for driver info</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;
