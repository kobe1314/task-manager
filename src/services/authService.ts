import type { User } from '../types';
import { simulateNetwork } from './api';

const MOCK_USER: User = {
  id: 'user-1',
  name: 'Alex Chen',
  email: 'alex@example.com',
  avatar: 'AC',
};

export async function login(_email: string, _password: string): Promise<User> {
  const result = await simulateNetwork(MOCK_USER);
  return result;
}

export async function logout(): Promise<void> {
  await simulateNetwork(undefined);
}

export async function getCurrentUser(): Promise<User> {
  const result = await simulateNetwork(MOCK_USER);
  return result;
}
