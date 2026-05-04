import { describe, it, expect, beforeEach } from 'vitest';
import { useTaskStore } from '../../store/useTaskStore';

describe('useTaskStore', () => {
  beforeEach(() => {
    useTaskStore.setState({
      tasks: [],
      filters: { status: 'all', search: '' },
      isLoading: false,
      error: null,
    });
  });

  describe('setFilters', () => {
    it('updates filters partially', () => {
      useTaskStore.getState().setFilters({ status: 'done' });
      expect(useTaskStore.getState().filters).toEqual({
        status: 'done',
        search: '',
      });
    });

    it('updates search term', () => {
      useTaskStore.getState().setFilters({ search: 'test' });
      expect(useTaskStore.getState().filters.search).toBe('test');
    });
  });

  describe('resetFilters', () => {
    it('resets to defaults', () => {
      useTaskStore.getState().setFilters({ status: 'done', search: 'hello' });
      useTaskStore.getState().resetFilters();
      expect(useTaskStore.getState().filters).toEqual({
        status: 'all',
        search: '',
      });
    });
  });

  describe('error state', () => {
    it('can set error', () => {
      useTaskStore.setState({ error: 'Something went wrong' });
      expect(useTaskStore.getState().error).toBe('Something went wrong');
    });
  });
});
