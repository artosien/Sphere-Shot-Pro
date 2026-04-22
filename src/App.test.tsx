import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import App from './App';

// Mock the page components to simplify testing
vi.mock('./pages/Splash', () => ({ default: () => <div data-testid="splash-page">Splash Page</div> }));
vi.mock('./pages/Home', () => ({ default: () => <div data-testid="home-page">Home Page</div> }));
vi.mock('./pages/Capture', () => ({ default: () => <div data-testid="capture-page">Capture Page</div> }));
vi.mock('./pages/Stitching', () => ({ default: () => <div data-testid="stitching-page">Stitching Page</div> }));
vi.mock('./pages/Viewer', () => ({ default: () => <div data-testid="viewer-page">Viewer Page</div> }));

describe('App Routing', () => {
  it('renders Splash page on default route "/"', () => {
    window.history.pushState({}, 'Test', '/');
    render(<App />);
    expect(screen.getByTestId('splash-page')).toBeInTheDocument();
  });

  it('renders Home page on "/home" route', () => {
    window.history.pushState({}, 'Test', '/home');
    render(<App />);
    expect(screen.getByTestId('home-page')).toBeInTheDocument();
  });

  it('renders Capture page on "/capture" route', () => {
    window.history.pushState({}, 'Test', '/capture');
    render(<App />);
    expect(screen.getByTestId('capture-page')).toBeInTheDocument();
  });

  it('renders Stitching page on "/stitching" route', () => {
    window.history.pushState({}, 'Test', '/stitching');
    render(<App />);
    expect(screen.getByTestId('stitching-page')).toBeInTheDocument();
  });

  it('renders Viewer page on "/viewer/:id" route', () => {
    window.history.pushState({}, 'Test', '/viewer/123');
    render(<App />);
    expect(screen.getByTestId('viewer-page')).toBeInTheDocument();
  });

  it('redirects to Splash page on unknown route', () => {
    window.history.pushState({}, 'Test', '/unknown-route-123');
    render(<App />);
    expect(screen.getByTestId('splash-page')).toBeInTheDocument();
  });
});
