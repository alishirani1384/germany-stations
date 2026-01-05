import React from 'react';

interface CityFilterProps {
  cities: string[];
  selectedCity: string;
  onCityChange: (city: string) => void;
}

export const CityFilter: React.FC<CityFilterProps> = ({
  cities,
  selectedCity,
  onCityChange,
}) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <label 
        htmlFor="city-filter" 
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        Filter by City
      </label>
      <div className="flex gap-2">
        <select
          id="city-filter"
          value={selectedCity}
          onChange={(e) => onCityChange(e.target.value)}
          className="flex-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        >
          <option value="">All Cities</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
        {selectedCity && (
          <button
            onClick={() => onCityChange('')}
            className="px-3 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
            aria-label="Clear filter"
          >
            ✕
          </button>
        )}
      </div>
      {selectedCity && (
        <p className="mt-2 text-sm text-gray-500">
          Showing stations in {selectedCity}
        </p>
      )}
    </div>
  );
};