import { useEffect } from 'react';
import { useStationsStore } from '../store/stationsStore';
import { fetchStations } from '../services/api';

export const useStations = () => {
  const { 
    stations, 
    filteredStations, 
    selectedStation,
    cityFilter,
    isLoading, 
    error, 
    cities,
    setStations, 
    setSelectedStation,
    setCityFilter,
    setLoading, 
    setError 
  } = useStationsStore();

  useEffect(() => {
    const loadStations = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const data = await fetchStations();
        setStations(data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch stations';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    if (stations.length === 0) {
      loadStations();
    }
  }, [stations.length, setStations, setLoading, setError]);

  return {
    stations,
    filteredStations,
    selectedStation,
    cityFilter,
    isLoading,
    error,
    cities,
    setSelectedStation,
    setCityFilter,
  };
};