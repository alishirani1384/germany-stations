import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CityFilter } from '../components/CityFilter';

const mockCities = ['Berlin', 'Hamburg', 'Munich', 'Frankfurt'];

describe('CityFilter', () => {
  const mockOnCityChange = vi.fn();

  beforeEach(() => {
    mockOnCityChange.mockClear();
  });

  it('renders all cities in dropdown', () => {
    render(
      <CityFilter
        cities={mockCities}
        selectedCity=""
        onCityChange={mockOnCityChange}
      />
    );

    const select = screen.getByLabelText(/filter by city/i);
    expect(select).toBeInTheDocument();
    
    mockCities.forEach((city) => {
      expect(screen.getByRole('option', { name: city })).toBeInTheDocument();
    });
  });

  it('calls onCityChange when city is selected', () => {
    render(
      <CityFilter
        cities={mockCities}
        selectedCity=""
        onCityChange={mockOnCityChange}
      />
    );

    const select = screen.getByLabelText(/filter by city/i);
    fireEvent.change(select, { target: { value: 'Berlin' } });

    expect(mockOnCityChange).toHaveBeenCalledWith('Berlin');
  });

  it('shows clear button when city is selected', () => {
    render(
      <CityFilter
        cities={mockCities}
        selectedCity="Berlin"
        onCityChange={mockOnCityChange}
      />
    );

    const clearButton = screen.getByLabelText(/clear filter/i);
    expect(clearButton).toBeInTheDocument();
  });

  it('clears filter when clear button is clicked', () => {
    render(
      <CityFilter
        cities={mockCities}
        selectedCity="Berlin"
        onCityChange={mockOnCityChange}
      />
    );

    const clearButton = screen.getByLabelText(/clear filter/i);
    fireEvent.click(clearButton);

    expect(mockOnCityChange).toHaveBeenCalledWith('');
  });

  it('shows selected city info text', () => {
    render(
      <CityFilter
        cities={mockCities}
        selectedCity="Berlin"
        onCityChange={mockOnCityChange}
      />
    );

    expect(screen.getByText(/showing stations in berlin/i)).toBeInTheDocument();
  });
});