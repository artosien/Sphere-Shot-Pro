import { render, screen, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Stitching from './Stitching';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('Stitching Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockNavigate.mockClear();
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('renders stitching screen correctly', () => {
    render(
      <MemoryRouter>
        <Stitching />
      </MemoryRouter>
    );

    expect(screen.getByText('Stitching your masterpiece...')).toBeInTheDocument();
    expect(screen.getByText('0%')).toBeInTheDocument();
    expect(screen.getByText('Cancel Stitching')).toBeInTheDocument();
  });

  it('updates progress over time and navigates on complete', () => {
    render(
      <MemoryRouter>
        <Stitching />
      </MemoryRouter>
    );

    expect(screen.getByText('0%')).toBeInTheDocument();

    // Fast-forward by 2500ms (50 updates * 50ms = 2500ms for 50%)
    act(() => {
      vi.advanceTimersByTime(2500);
    });

    // progress should be around 50%
    expect(screen.getByText('50%')).toBeInTheDocument();

    // Fast-forward another 2500ms to hit 100%
    act(() => {
      vi.advanceTimersByTime(2500);
    });

    expect(screen.getByText('100%')).toBeInTheDocument();

    // After 100%, there is a setTimeout of 500ms before navigating
    expect(mockNavigate).not.toHaveBeenCalled();

    // Advance time to execute the callback inside the last interval
    act(() => {
      vi.advanceTimersByTime(50);
    });

    // Advance time for the setTimeout
    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(mockNavigate).toHaveBeenCalledWith('/viewer/new-project');
  });

  it('cancels stitching when clicking cancel', () => {
    render(
      <MemoryRouter>
        <Stitching />
      </MemoryRouter>
    );

    const cancelBtn = screen.getByText('Cancel Stitching');
    cancelBtn.click();

    expect(mockNavigate).toHaveBeenCalledWith('/home');
  });
});
