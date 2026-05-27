import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ContactForm } from './ContactForm';

describe('ContactForm', () => {
  it('submits and shows success state, then resets to form', async () => {
    vi.useFakeTimers();

    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/your name/i), {
      target: { value: 'Jane Doe' },
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'jane@company.com' },
    });

    fireEvent.click(screen.getByRole('button', { name: /submit inquiry proposal/i }));

    await vi.runAllTimersAsync();

    expect(
      screen.getByRole('heading', { name: /proposal logged successfully/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/ticket id/i)).toBeInTheDocument();
    expect(screen.getByText(/status/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /submit another inquiry/i }));

    expect(screen.getByRole('button', { name: /submit inquiry proposal/i })).toBeInTheDocument();

    vi.useRealTimers();
  });
});
