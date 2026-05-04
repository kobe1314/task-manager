import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { simulateNetwork, ApiError, generateId, now } from '../../services/api';

describe('ApiError', () => {
  it('creates error with default status code', () => {
    const err = new ApiError('test error');
    expect(err.message).toBe('test error');
    expect(err.statusCode).toBe(500);
    expect(err.name).toBe('ApiError');
  });

  it('creates error with custom status code', () => {
    const err = new ApiError('not found', 404);
    expect(err.statusCode).toBe(404);
  });
});

describe('simulateNetwork', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns the data after delay', async () => {
    const promise = simulateNetwork({ foo: 'bar' });
    vi.advanceTimersByTime(400);
    const result = await promise;
    expect(result).toEqual({ foo: 'bar' });
  });

  it('throws ApiError on random failure', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.01);

    const promise = simulateNetwork('data');
    vi.advanceTimersByTime(400);
    await expect(promise).rejects.toThrow(ApiError);
    await expect(promise).rejects.toThrow('Network error: request failed');

    vi.restoreAllMocks();
  });
});

describe('generateId', () => {
  it('returns a string', () => {
    const id = generateId();
    expect(typeof id).toBe('string');
    expect(id.length).toBeGreaterThan(0);
  });

  it('returns unique values', () => {
    const ids = new Set(Array.from({ length: 100 }, () => generateId()));
    expect(ids.size).toBe(100);
  });
});

describe('now', () => {
  it('returns ISO string', () => {
    const result = now();
    expect(() => new Date(result)).not.toThrow();
    expect(new Date(result).toISOString()).toBe(result);
  });
});
