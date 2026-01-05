import React from 'react';
import { Map } from './components/Map';
import { StationsList } from './components/StationsList';
import { CityFilter } from './components/CityFilter';
import { LoadingSpinner } from './components/LoadingSpinner';
import { useStations } from './hooks/useStations';

const App: React.FC = () => {
  const {
    filteredStations,
    selectedStation,
    cityFilter,
    isLoading,
    error,
    cities,
    setSelectedStation,
    setCityFilter,
  } = useStations();

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h1 className="text-xl font-bold text-gray-800 mb-2">Error Loading Data</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🚂</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                German Train Stations
              </h1>
              <p className="text-sm text-gray-500">
                Explore train stations across Germany
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="h-[600px]">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <CityFilter
                cities={cities}
                selectedCity={cityFilter}
                onCityChange={setCityFilter}
              />
              <StationsList
                stations={filteredStations}
                selectedStation={selectedStation}
                onStationClick={setSelectedStation}
              />
            </div>

            {/* Map */}
            <div className="lg:col-span-2 h-[600px]">
              <Map
                stations={filteredStations}
                selectedStation={selectedStation}
                onMarkerClick={setSelectedStation}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;