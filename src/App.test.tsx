import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders core marketing sections', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /we build the software that powers tech leaders\./i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: /world-class digital solutions/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: /see our agents work live/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: /our production-grade stack/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: /let's engineer your vision/i }),
    ).toBeInTheDocument();
  });

  it('renders contact call-to-action', () => {
    render(<App />);

    expect(
      screen.getAllByRole('button', { name: /submit inquiry proposal/i }).length,
    ).toBeGreaterThan(0);
  });
});
