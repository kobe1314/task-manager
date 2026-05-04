import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchTasks, createTask, updateTask, deleteTask } from '../../services/taskService';
import type { Task } from '../../types';

function clearStorage() {
  try {
    localStorage.removeItem('task-manager-tasks');
  } catch {
    // localStorage may not be available
  }
}

function getStoredTasks(): Task[] {
  try {
    const raw = localStorage.getItem('task-manager-tasks');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

describe('taskService', () => {
  beforeEach(() => {
    clearStorage();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  describe('fetchTasks', () => {
    it('seeds initial tasks when storage is empty', async () => {
      // Force Math.random to return a value > 0.05 to avoid simulated errors
      vi.spyOn(Math, 'random').mockReturnValue(0.5);
      const promise = fetchTasks();
      vi.advanceTimersByTime(400);
      const tasks = await promise;
      expect(tasks.length).toBeGreaterThanOrEqual(5);
      expect(tasks[0]).toHaveProperty('id');
      expect(tasks[0]).toHaveProperty('title');
      expect(tasks[0]).toHaveProperty('status');
    });

    it('returns cached tasks from storage', async () => {
      const seed: Task[] = [
        {
          id: 't1',
          title: 'Test Task',
          description: 'desc',
          status: 'todo',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      localStorage.setItem('task-manager-tasks', JSON.stringify(seed));

      vi.spyOn(Math, 'random').mockReturnValue(0.5);
      const promise = fetchTasks();
      vi.advanceTimersByTime(400);
      const tasks = await promise;
      expect(tasks).toHaveLength(1);
      expect(tasks[0].title).toBe('Test Task');
    });
  });

  describe('createTask', () => {
    it('adds a new task to storage', async () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5);

      const promise = createTask({ title: 'New Task', description: 'desc', status: 'todo' });
      vi.advanceTimersByTime(400);
      const task = await promise;

      expect(task.title).toBe('New Task');
      expect(task.status).toBe('todo');
      expect(task.id).toBeTruthy();

      const stored = getStoredTasks();
      expect(stored).toHaveLength(1);
      expect(stored[0].id).toBe(task.id);
    });
  });

  describe('updateTask', () => {
    it('updates an existing task', async () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5);

      const createPromise = createTask({ title: 'Original', description: '', status: 'todo' });
      vi.advanceTimersByTime(400);
      const created = await createPromise;

      const updatePromise = updateTask(created.id, { title: 'Updated', status: 'done' });
      vi.advanceTimersByTime(400);
      const updated = await updatePromise;

      expect(updated.title).toBe('Updated');
      expect(updated.status).toBe('done');
      expect(updated.id).toBe(created.id);
    });

    it('throws on non-existent task', async () => {
      const promise = updateTask('non-existent', { title: 'Nope' });
      vi.advanceTimersByTime(400);
      await expect(promise).rejects.toThrow('Task non-existent not found');
    });
  });

  describe('deleteTask', () => {
    it('removes a task from storage', async () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5);

      const createPromise = createTask({ title: 'To Delete', description: '', status: 'todo' });
      vi.advanceTimersByTime(400);
      const created = await createPromise;

      const deletePromise = deleteTask(created.id);
      vi.advanceTimersByTime(400);
      await deletePromise;

      const stored = getStoredTasks();
      expect(stored.find((t) => t.id === created.id)).toBeUndefined();
    });

    it('throws on non-existent task', async () => {
      const promise = deleteTask('non-existent');
      vi.advanceTimersByTime(400);
      await expect(promise).rejects.toThrow('Task non-existent not found');
    });
  });
});
