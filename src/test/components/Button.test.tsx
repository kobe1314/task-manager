import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from '../../components/ui/Button';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('applies variant classes', () => {
    render(<Button variant="danger">Delete</Button>);
    const btn = screen.getByText('Delete');
    expect(btn.className).toContain('bg-red-600');
  });

  it('applies size classes', () => {
    render(<Button size="lg">Big</Button>);
    const btn = screen.getByText('Big');
    expect(btn.className).toContain('px-6');
  });

  it('shows loading spinner and disables', () => {
    render(<Button isLoading>Saving</Button>);
    const btn = screen.getByText('Saving').closest('button');
    expect(btn).toBeDisabled();
    // Spinner SVG should be present
    expect(btn?.querySelector('svg')).toBeInTheDocument();
  });

  it('forwards disabled prop', () => {
    render(<Button disabled>Nope</Button>);
    const btn = screen.getByText('Nope').closest('button');
    expect(btn).toBeDisabled();
  });
});
