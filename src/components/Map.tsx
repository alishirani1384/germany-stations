import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Station } from '../types/station';

// Fix for default marker icons in React-Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Default icon
const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Selected/highlighted icon
const selectedIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [35, 57],
  iconAnchor: [17, 57],
  popupAnchor: [1, -45],
  shadowSize: [57, 57],
  className: 'selected-marker',
});

L.Marker.prototype.options.icon = defaultIcon;

// Germany center coordinates
const GERMANY_CENTER: [number, number] = [51.1657, 10.4515];
const DEFAULT_ZOOM = 6;
const SELECTED_ZOOM = 12;

interface MapProps {
  stations: Station[];
  selectedStation: Station | null;
  onMarkerClick: (station: Station) => void;
}

// Component to handle map updates when selection changes
const MapUpdater: React.FC<{ selectedStation: Station | null }> = ({ 
  selectedStation 
}) => {
  const map = useMap();
  const previousStationRef = useRef<Station | null>(null);

  useEffect(() => {
    if (selectedStation && selectedStation !== previousStationRef.current) {
      map.flyTo([selectedStation.lat, selectedStation.lng], SELECTED_ZOOM, {
        duration: 1,
      });
    }
    previousStationRef.current = selectedStation;
  }, [selectedStation, map]);

  return null;
};

// Component to fit bounds to filtered stations
const BoundsFitter: React.FC<{ stations: Station[]; selectedStation: Station | null }> = ({ 
  stations,
  selectedStation 
}) => {
  const map = useMap();
  const previousLengthRef = useRef<number>(0);

  useEffect(() => {
    // Only fit bounds when filter changes (stations array length changes)
    // and no station is selected
    if (
      stations.length !== previousLengthRef.current && 
      stations.length > 0 && 
      !selectedStation
    ) {
      if (stations.length === 1) {
        map.flyTo([stations[0].lat, stations[0].lng], SELECTED_ZOOM, {
          duration: 0.5,
        });
      } else {
        const bounds = L.latLngBounds(
          stations.map((s) => [s.lat, s.lng] as [number, number])
        );
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
      }
    }
    previousLengthRef.current = stations.length;
  }, [stations, selectedStation, map]);

  return null;
};

export const Map: React.FC<MapProps> = ({
  stations,
  selectedStation,
  onMarkerClick,
}) => {
  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
      <MapContainer
        center={GERMANY_CENTER}
        zoom={DEFAULT_ZOOM}
        className="h-full w-full"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapUpdater selectedStation={selectedStation} />
        <BoundsFitter stations={stations} selectedStation={selectedStation} />
        
        {stations.map((station) => {
          const isSelected = selectedStation?.id === station.id;
          
          return (
            <Marker
              key={station.id}
              position={[station.lat, station.lng]}
              icon={isSelected ? selectedIcon : defaultIcon}
              eventHandlers={{
                click: () => onMarkerClick(station),
              }}
            >
              <Popup>
                <div className="text-center">
                  <strong className="text-lg">{station.name}</strong>
                  <br />
                  <span className="text-gray-600">{station.city}</span>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};