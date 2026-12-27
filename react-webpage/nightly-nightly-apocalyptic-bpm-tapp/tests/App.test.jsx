import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../src/App';

// Mock rationale: Mock Date.now to simulate deterministic tap timing intervals
describe('App Component', () => {
  it('renders initial state correctly', () => {
    render(<App />);
    expect(screen.getByText(/BPM Tapper/i)).toBeInTheDocument();
    expect(screen.getByText(/0 BPM/i)).toBeInTheDocument();
    expect(screen.getByText(/Awaiting Rhythm/i)).toBeInTheDocument();
  });

  it('calculates BPM on taps', () => {
    const mockNow = 1000000;
    vi.spyOn(Date, 'now').mockReturnValue(mockNow);
    
    render(<App />);
    const tapButton = screen.getByRole('button', { name: /TAP BEAT/i });

    fireEvent.click(tapButton);
    expect(screen.getByText(/0 BPM/i)).toBeInTheDocument();

    // Simulate 500ms later (120 BPM)
    vi.spyOn(Date, 'now').mockReturnValue(mockNow + 500);
    fireEvent.click(tapButton);

    expect(screen.getByText(/120 BPM/i)).toBeInTheDocument();
    expect(screen.getByText(/Raider Encounter/i)).toBeInTheDocument();

    vi.restoreAllMocks();
  });
});
