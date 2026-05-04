import { useTaskStore } from '../../store/useTaskStore';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { useDebounce } from '../../hooks/useDebounce';
import { useState, useEffect } from 'react';

export function TaskFilters() {
  const filters = useTaskStore((s) => s.filters);
  const setFilters = useTaskStore((s) => s.setFilters);
  const resetFilters = useTaskStore((s) => s.resetFilters);
  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebounce(searchInput, 300);

  useEffect(() => {
    setFilters({ search: debouncedSearch });
  }, [debouncedSearch, setFilters]);

  const hasActiveFilters = filters.status !== 'all' || filters.search !== '';

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="w-64">
        <Input
          placeholder="Search tasks..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
      </div>
      <div className="w-44">
        <Select
          value={filters.status}
          onChange={(e) =>
            setFilters({ status: e.target.value as 'all' | 'todo' | 'in-progress' | 'done' })
          }
          options={[
            { value: 'all', label: 'All Statuses' },
            { value: 'todo', label: 'Todo' },
            { value: 'in-progress', label: 'In Progress' },
            { value: 'done', label: 'Done' },
          ]}
        />
      </div>
      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={resetFilters}>
          Clear Filters
        </Button>
      )}
    </div>
  );
}
