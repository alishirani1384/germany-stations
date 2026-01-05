import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StationsList } from '../components/StationsList';
import type { Station } from '../types/station';

const mockStations: Station[] = [
  { id: 1, name: 'Berlin Hbf', city: 'Berlin', lat: 52.5251, lng: 13.3694 },
  { id: 2, name: 'Hamburg Hbf', city: 'Hamburg', lat: 53.553, lng: 10.0067 },
  { id: 3, name: 'Munich Hbf', city: 'Munich', lat: 48.1402, lng: 11.5586 },
];

describe('StationsList', () => {
  const mockOnStationClick = vi.fn();

  beforeEach(() => {
    mockOnStationClick.mockClear();
  });

  it('renders all stations correctly', () => {
    render(
      <StationsList
        stations={mockStations}
        selectedStation={null}
        onStationClick={mockOnStationClick}
      />
    );

    expect(screen.getByText('Berlin Hbf')).toBeInTheDocument();
    expect(screen.getByText('Hamburg Hbf')).toBeInTheDocument();
    expect(screen.getByText('Munich Hbf')).toBeInTheDocument();
    expect(screen.getByText('Berlin')).toBeInTheDocument();
    expect(screen.getByText('Hamburg')).toBeInTheDocument();
    expect(screen.getByText('Munich')).toBeInTheDocument();
  });

  it('displays correct station count', () => {
    render(
      <StationsList
        stations={mockStations}
        selectedStation={null}
        onStationClick={mockOnStationClick}
      />
    );

    expect(screen.getByText('Stations (3)')).toBeInTheDocument();
  });

  it('calls onStationClick when a station is clicked', () => {
    render(
      <StationsList
        stations={mockStations}
        selectedStation={null}
        onStationClick={mockOnStationClick}
      />
    );

    fireEvent.click(screen.getByText('Berlin Hbf'));
    
    expect(mockOnStationClick).toHaveBeenCalledTimes(1);
    expect(mockOnStationClick).toHaveBeenCalledWith(mockStations[0]);
  });

  it('highlights the selected station', () => {
    render(
      <StationsList
        stations={mockStations}
        selectedStation={mockStations[0]}
        onStationClick={mockOnStationClick}
      />
    );

    const selectedButton = screen.getByTestId('station-item-1');
    expect(selectedButton).toHaveClass('bg-blue-100');
  });

  it('displays empty state when no stations', () => {
    render(
      <StationsList
        stations={[]}
        selectedStation={null}
        onStationClick={mockOnStationClick}
      />
    );

    expect(screen.getByText('No stations found.')).toBeInTheDocument();
  });

  it('renders accessible list structure', () => {
    render(
      <StationsList
        stations={mockStations}
        selectedStation={null}
        onStationClick={mockOnStationClick}
      />
    );

    const list = screen.getByRole('list', { name: /train stations list/i });
    expect(list).toBeInTheDocument();
  });
});