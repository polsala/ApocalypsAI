import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../src/App';

// Mock rationale: Testing React UI rendering and state interaction offline without external browser dependencies
describe('Wasteland Loot Roller', () => {
  test('renders initial title and buttons', () => {
    render(<App />);
    expect(screen.getByText(/WASTELAND LOOT RICE & ROLLER/i)).toBeInTheDocument();
    expect(screen.getByText(/Scavenge & Roll Loot/i)).toBeInTheDocument();
  });

  test('rolls loot on button click', () => {
    render(<App />);
    const rollButton = screen.getByText(/Scavenge & Roll Loot/i);
    fireEvent.click(rollButton);
    // Check if one of the categories or item names appears in the output container
    expect(screen.getByText(/Stash Item/i)).toBeInTheDocument();
  });
});
