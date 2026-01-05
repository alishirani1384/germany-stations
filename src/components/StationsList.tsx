import React from 'react';
import type { Station } from '../types/station';

interface StationsListProps {
  stations: Station[];
  selectedStation: Station | null;
  onStationClick: (station: Station) => void;
}

export const StationsList: React.FC<StationsListProps> = ({
  stations,
  selectedStation,
  onStationClick,
}) => {
  if (stations.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
        <p>No stations found.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">
          Stations ({stations.length})
        </h2>
      </div>
      <ul 
        className="divide-y divide-gray-200 max-h-[400px] overflow-y-auto"
        role="list"
        aria-label="Train stations list"
      >
        {stations.map((station) => {
          const isSelected = selectedStation?.id === station.id;
          
          return (
            <li key={station.id}>
              <button
                onClick={() => onStationClick(station)}
                className={`w-full text-left px-4 py-3 transition-colors hover:bg-blue-50 focus:outline-none focus:bg-blue-50 ${
                  isSelected 
                    ? 'bg-blue-100 border-l-4 border-blue-500' 
                    : ''
                }`}
                aria-pressed={isSelected}
                data-testid={`station-item-${station.id}`}
              >
                <div className="font-medium text-gray-900">{station.name}</div>
                <div className="text-sm text-gray-500">{station.city}</div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};