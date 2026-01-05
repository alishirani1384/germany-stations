export interface Station {
  id: number;
  name: string;
  city: string;
  lat: number;
  lng: number;
}

export interface StationsState {
  stations: Station[];
  filteredStations: Station[];
  selectedStation: Station | null;
  cityFilter: string;
  isLoading: boolean;
  error: string | null;
  cities: string[];
  
  // Actions
  setStations: (stations: Station[]) => void;
  setSelectedStation: (station: Station | null) => void;
  setCityFilter: (city: string) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}