import type { Task, CreateTaskDTO, UpdateTaskDTO } from '../types';
import { simulateNetwork, generateId, now } from './api';

const STORAGE_KEY = 'task-manager-tasks';

function loadFromStorage(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // corrupted data, reset
  }
  return [];
}

function saveToStorage(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Seed some initial tasks if none exist
function seedInitialTasks(): Task[] {
  const t = new Date();
  const day = 86400000;
  const tasks: Task[] = [
    {
      id: generateId(),
      title: 'Design system architecture',
      description: 'Create the high-level architecture diagram for the task manager application.',
      status: 'done',
      createdAt: new Date(t.getTime() - day * 3).toISOString(),
      updatedAt: new Date(t.getTime() - day).toISOString(),
    },
    {
      id: generateId(),
      title: 'Implement authentication',
      description: 'Set up user authentication with mock API layer.',
      status: 'in-progress',
      createdAt: new Date(t.getTime() - day * 2).toISOString(),
      updatedAt: new Date(t.getTime() - day * 2).toISOString(),
    },
    {
      id: generateId(),
      title: 'Build task CRUD UI',
      description: 'Create the task management interface with create, edit, and delete functionality.',
      status: 'todo',
      createdAt: new Date(t.getTime() - day).toISOString(),
      updatedAt: new Date(t.getTime() - day).toISOString(),
    },
    {
      id: generateId(),
      title: 'Add filtering and search',
      description: 'Implement status filtering and text search for the task list.',
      status: 'todo',
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: generateId(),
      title: 'Write unit tests',
      description: 'Add comprehensive unit tests for stores and services.',
      status: 'todo',
      createdAt: now(),
      updatedAt: now(),
    },
  ];
  saveToStorage(tasks);
  return tasks;
}

export async function fetchTasks(): Promise<Task[]> {
  let tasks = loadFromStorage();
  if (tasks.length === 0) {
    tasks = seedInitialTasks();
  }
  return simulateNetwork([...tasks]);
}

export async function createTask(dto: CreateTaskDTO): Promise<Task> {
  const task: Task = {
    id: generateId(),
    title: dto.title,
    description: dto.description,
    status: dto.status,
    createdAt: now(),
    updatedAt: now(),
  };
  const tasks = loadFromStorage();
  tasks.push(task);
  saveToStorage(tasks);
  return simulateNetwork(task);
}

export async function updateTask(id: string, dto: UpdateTaskDTO): Promise<Task> {
  const tasks = loadFromStorage();
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error(`Task ${id} not found`);
  }
  tasks[index] = {
    ...tasks[index],
    ...dto,
    updatedAt: now(),
  };
  saveToStorage(tasks);
  return simulateNetwork(tasks[index]);
}

export async function deleteTask(id: string): Promise<void> {
  const tasks = loadFromStorage();
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error(`Task ${id} not found`);
  }
  tasks.splice(index, 1);
  saveToStorage(tasks);
  return simulateNetwork(undefined);
}
