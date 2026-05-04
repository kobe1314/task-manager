import { create } from 'zustand';
import type { Task, CreateTaskDTO, UpdateTaskDTO, TaskFilters } from '../types';
import * as taskService from '../services/taskService';

interface TaskState {
  tasks: Task[];
  filters: TaskFilters;
  isLoading: boolean;
  error: string | null;

  fetchTasks: () => Promise<void>;
  createTask: (dto: CreateTaskDTO) => Promise<void>;
  updateTask: (id: string, dto: UpdateTaskDTO) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  setFilters: (filters: Partial<TaskFilters>) => void;
  resetFilters: () => void;
}

const DEFAULT_FILTERS: TaskFilters = {
  status: 'all',
  search: '',
};

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  filters: { ...DEFAULT_FILTERS },
  isLoading: false,
  error: null,

  fetchTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      const tasks = await taskService.fetchTasks();
      set({ tasks, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch tasks';
      set({ error: message, isLoading: false });
    }
  },

  createTask: async (dto: CreateTaskDTO) => {
    set({ isLoading: true, error: null });
    try {
      const task = await taskService.createTask(dto);
      set((state) => ({
        tasks: [...state.tasks, task],
        isLoading: false,
      }));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create task';
      set({ error: message, isLoading: false });
      throw err;
    }
  },

  updateTask: async (id: string, dto: UpdateTaskDTO) => {
    set({ isLoading: true, error: null });
    try {
      const updated = await taskService.updateTask(id, dto);
      set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? updated : t)),
        isLoading: false,
      }));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update task';
      set({ error: message, isLoading: false });
      throw err;
    }
  },

  deleteTask: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await taskService.deleteTask(id);
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id),
        isLoading: false,
      }));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete task';
      set({ error: message, isLoading: false });
      throw err;
    }
  },

  setFilters: (partial: Partial<TaskFilters>) => {
    set((state) => ({
      filters: { ...state.filters, ...partial },
    }));
  },

  resetFilters: () => {
    set({ filters: { ...DEFAULT_FILTERS } });
  },
}));
