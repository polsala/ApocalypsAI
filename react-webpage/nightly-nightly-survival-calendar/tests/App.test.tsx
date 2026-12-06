import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App, { getTipForDate } from '../src/App';

test('renders the correct tip for a mocked date', () => {
  // Mock Date.now() to return a fixed timestamp (2023‑01‑02 UTC)
  const mockTimestamp = new Date('2023-01-02T00:00:00Z').getTime();
  jest.spyOn(Date, 'now').mockReturnValue(mockTimestamp);

  render(<App />);

  const expectedTip = getTipForDate(new Date(mockTimestamp));
  const tipElement = screen.getByText(expectedTip);
  expect(tipElement).toBeInTheDocument();
});
