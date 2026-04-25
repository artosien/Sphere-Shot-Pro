import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import Splash from '../Splash';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('Splash Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockNavigate.mockClear();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it('renders without crashing', () => {
    render(
      <MemoryRouter>
        <Splash />
      </MemoryRouter>
    );

    expect(screen.getByText('Sphere Shot Pro')).toBeInTheDocument();
    expect(screen.getByText('Initializing Environment')).toBeInTheDocument();
  });

  it('navigates to /home after 3 seconds', () => {
    render(
      <MemoryRouter>
        <Splash />
      </MemoryRouter>
    );

    // Initial state: not navigated
    expect(mockNavigate).not.toHaveBeenCalled();

    // Fast-forward time by less than 3 seconds
    vi.advanceTimersByTime(2999);
    expect(mockNavigate).not.toHaveBeenCalled();

    // Fast-forward to 3 seconds
    vi.advanceTimersByTime(1);
    expect(mockNavigate).toHaveBeenCalledWith('/home');
    expect(mockNavigate).toHaveBeenCalledTimes(1);
  });

  it('clears timeout on unmount', () => {
    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');

    const { unmount } = render(
      <MemoryRouter>
        <Splash />
      </MemoryRouter>
    );

    // Unmount before timer finishes
    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();

    clearTimeoutSpy.mockRestore();
  });
});
