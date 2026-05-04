import { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { TaskTable } from '../components/tasks/TaskTable';
import { TaskForm } from '../components/tasks/TaskForm';
import type { Task, CreateTaskDTO, UpdateTaskDTO } from '../types';

export function Tasks() {
  const {
    tasks,
    isLoading,
    error,
    createTask,
    updateTask,
    deleteTask,
  } = useTasks();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  const handleCreate = async (data: CreateTaskDTO | UpdateTaskDTO) => {
    await createTask(data as CreateTaskDTO);
    setIsFormOpen(false);
  };

  const handleEdit = async (data: CreateTaskDTO | UpdateTaskDTO) => {
    if (!editingTask) return;
    await updateTask(editingTask.id, data);
    setEditingTask(undefined);
  };

  const handleStatusChange = async (id: string, status: Task['status']) => {
    await updateTask(id, { status });
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Tasks</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage your tasks — {tasks.length} task{tasks.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>+ New Task</Button>
      </div>

      <TaskFilters />

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      <TaskTable
        tasks={tasks}
        onEdit={(task) => setEditingTask(task)}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
        isLoading={isLoading}
      />

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Create Task"
      >
        <TaskForm
          onSubmit={handleCreate}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={!!editingTask}
        onClose={() => setEditingTask(undefined)}
        title="Edit Task"
      >
        {editingTask && (
          <TaskForm
            task={editingTask}
            onSubmit={handleEdit}
            onCancel={() => setEditingTask(undefined)}
          />
        )}
      </Modal>
    </div>
  );
}
