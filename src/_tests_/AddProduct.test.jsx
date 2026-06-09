import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, test, expect, vi, beforeEach } from 'vitest';
import AddProduct from '../pages/AddProduct';
import '@testing-library/jest-dom';

beforeEach(() => {
  const store = {};
  window.localStorage = {
    getItem: vi.fn((key) => store[key] || null),
    setItem: vi.fn((key, value) => { store[key] = value.toString(); }),
    clear: vi.fn(() => { }),
  };
});

describe('Validation Error UI Render Interactivity Tests', () => {
  test('rejects empty input values and fires DOM messages', () => {
    const mockOnAdd = vi.fn();
    render(
      <BrowserRouter>
        <AddProduct onAdd={mockOnAdd} />
      </BrowserRouter>
    );

    const submit = screen.getByRole('button', { name: /save to inventory matrix/i });
    fireEvent.click(submit);

    expect(screen.getByText(/product designation required/i)).toBeInTheDocument();
    expect(screen.getByText(/price must be greater than zero/i)).toBeInTheDocument();
    expect(mockOnAdd).not.toHaveBeenCalled();
  });
});