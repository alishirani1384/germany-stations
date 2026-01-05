import { describe, it, expect, beforeEach } from 'vitest';
import { useStationsStore } from '../store/stationsStore';
import type { Station } from '../types/station';

const mockStations: Station[] = [
  { id: 1, name: 'Berlin Hbf', city: 'Berlin', lat: 52.5251, lng: 13.3694 },
  { id: 2, name: 'Berlin Ost', city: 'Berlin', lat: 52.5108, lng: 13.4348 },
  { id: 3, name: 'Hamburg Hbf', city: 'Hamburg', lat: 53.553, lng: 10.0067 },
];

describe('stationsStore', () => {
  beforeEach(() => {
    // Reset the store before each test
    useStationsStore.setState({
      stations: [],
      filteredStations: [],
      selectedStation: null,
      cityFilter: '',
      isLoading: false,
      error: null,
      cities: [],
    });
  });

  it('sets stations and extracts unique cities', () => {
    const { setStations } = useStationsStore.getState();
    
    setStations(mockStations);
    
    const state = useStationsStore.getState();
    expect(state.stations).toEqual(mockStations);
    expect(state.filteredStations).toEqual(mockStations);
    expect(state.cities).toEqual(['Berlin', 'Hamburg']);
  });

  it('filters stations by city', () => {
    const { setStations, setCityFilter } = useStationsStore.getState();
    
    setStations(mockStations);
    setCityFilter('Berlin');
    
    const state = useStationsStore.getState();
    expect(state.filteredStations).toHaveLength(2);
    expect(state.filteredStations.every((s) => s.city === 'Berlin')).toBe(true);
    expect(state.cityFilter).toBe('Berlin');
  });

  it('shows all stations when filter is cleared', () => {
    const { setStations, setCityFilter } = useStationsStore.getState();
    
    setStations(mockStations);
    setCityFilter('Berlin');
    setCityFilter('');
    
    const state = useStationsStore.getState();
    expect(state.filteredStations).toEqual(mockStations);
    expect(state.cityFilter).toBe('');
  });

  it('clears selected station when filter changes', () => {
    const { setStations, setSelectedStation, setCityFilter } = useStationsStore.getState();
    
    setStations(mockStations);
    setSelectedStation(mockStations[0]);
    setCityFilter('Hamburg');
    
    const state = useStationsStore.getState();
    expect(state.selectedStation).toBeNull();
  });

  it('sets loading state correctly', () => {
    const { setLoading } = useStationsStore.getState();
    
    setLoading(true);
    expect(useStationsStore.getState().isLoading).toBe(true);
    
    setLoading(false);
    expect(useStationsStore.getState().isLoading).toBe(false);
  });

  it('sets error state correctly', () => {
    const { setError } = useStationsStore.getState();
    
    setError('Network error');
    expect(useStationsStore.getState().error).toBe('Network error');
    
    setError(null);
    expect(useStationsStore.getState().error).toBeNull();
  });
});