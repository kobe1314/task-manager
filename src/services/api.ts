const SIMULATED_DELAY_MS = 400;
const ERROR_RATE = 0.05; // 5% chance of random failure

export class ApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
  }
}

export async function simulateNetwork<T>(data: T): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));

  if (Math.random() < ERROR_RATE) {
    throw new ApiError('Network error: request failed', 503);
  }

  return data;
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function now(): string {
  return new Date().toISOString();
}
