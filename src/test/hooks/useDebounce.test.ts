import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '../../hooks/useDebounce';

describe('useDebounce', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns initial value immediately', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useDebounce('hello', 300));
    expect(result.current).toBe('hello');
    vi.useRealTimers();
  });

  it('does not update before delay', () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      { initialProps: { value: 'hello' } },
    );

    rerender({ value: 'world' });
    expect(result.current).toBe('hello');

    vi.useRealTimers();
  });

  it('updates after delay', async () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 100),
      { initialProps: { value: 'hello' } },
    );

    rerender({ value: 'world' });

    // Wait for debounce timeout
    await new Promise((resolve) => setTimeout(resolve, 150));

    expect(result.current).toBe('world');
  });
});
