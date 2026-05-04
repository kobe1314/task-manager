export type { Task, TaskStatus, CreateTaskDTO, UpdateTaskDTO, TaskFilters } from './task';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export type PageTab = 'dashboard' | 'tasks';
