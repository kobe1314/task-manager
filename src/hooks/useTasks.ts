import { useEffect } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import { useDebounce } from './useDebounce';

export function useTasks() {
  const {
    tasks,
    filters,
    isLoading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    setFilters,
    resetFilters,
  } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const debouncedSearch = useDebounce(filters.search, 300);

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = filters.status === 'all' || task.status === filters.status;
    const matchesSearch =
      debouncedSearch === '' ||
      task.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      task.description.toLowerCase().includes(debouncedSearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    filters,
    isLoading,
    error,
    createTask,
    updateTask,
    deleteTask,
    setFilters,
    resetFilters,
  };
}
