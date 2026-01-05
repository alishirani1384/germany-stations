import { create } from 'zustand';
import type { StationsState, Station } from '../types/station';

export const useStationsStore = create<StationsState>((set, get) => ({
  stations: [],
  filteredStations: [],
  selectedStation: null,
  cityFilter: '',
  isLoading: false,
  error: null,
  cities: [],

  setStations: (stations: Station[]) => {
    const cities = [...new Set(stations.map((s) => s.city))].sort();
    set({
      stations,
      filteredStations: stations,
      cities,
    });
  },

  setSelectedStation: (station: Station | null) => {
    set({ selectedStation: station });
  },

  setCityFilter: (city: string) => {
    const { stations } = get();
    const filteredStations = city
      ? stations.filter((s) => s.city.toLowerCase() === city.toLowerCase())
      : stations;
    
    set({
      cityFilter: city,
      filteredStations,
      selectedStation: null,
    });
  },

  setLoading: (isLoading: boolean) => {
    set({ isLoading });
  },

  setError: (error: string | null) => {
    set({ error });
  },
}));