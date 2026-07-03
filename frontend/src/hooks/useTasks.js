import { useCallback, useEffect, useState } from 'react';
import { taskApi } from '../services/api';
import { useToast } from '../context/ToastContext';

const DEFAULT_FILTERS = { status: '', priority: '', search: '', sortBy: 'createdAt', order: 'desc' };
const PRIORITY_WEIGHT = { low: 1, medium: 2, high: 3 };

const normalizeSearch = (value = '') => value.trim().toLowerCase();

const matchesActiveView = (task, filters, search) => {
  if (filters.status && task.status !== filters.status) return false;
  if (filters.priority && task.priority !== filters.priority) return false;
  if (search && !task.title.toLowerCase().includes(search)) return false;
  return true;
};

const compareOptionalDates = (left, right, order) => {
  if (!left && !right) return 0;
  if (!left) return order === 'asc' ? -1 : 1;
  if (!right) return order === 'asc' ? 1 : -1;

  const diff = new Date(left).getTime() - new Date(right).getTime();
  return order === 'asc' ? diff : -diff;
};

const compareTasks = (left, right, sortBy, order) => {
  const direction = order === 'asc' ? 1 : -1;

  if (sortBy === 'priority') {
    const diff = (PRIORITY_WEIGHT[left.priority] ?? 0) - (PRIORITY_WEIGHT[right.priority] ?? 0);
    if (diff !== 0) return diff * direction;
    return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
  }

  if (sortBy === 'title' || sortBy === 'status') {
    return left[sortBy].localeCompare(right[sortBy]) * direction;
  }

  if (sortBy === 'dueDate') {
    return compareOptionalDates(left.dueDate, right.dueDate, order);
  }

  const diff = new Date(left[sortBy]).getTime() - new Date(right[sortBy]).getTime();
  return diff * direction;
};

const syncVisibleTasks = (tasks, filters, search) =>
  tasks
    .filter((task) => matchesActiveView(task, filters, search))
    .sort((left, right) => compareTasks(left, right, filters.sortBy, filters.order));

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const { showToast } = useToast();

  // Debounce the search term so we're not firing a request on every keystroke
  useEffect(() => {
    const handle = setTimeout(() => setDebouncedSearch(filters.search), 400);
    return () => clearTimeout(handle);
  }, [filters.search]);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await taskApi.getAll({
        status: filters.status,
        priority: filters.priority,
        search: debouncedSearch,
        sortBy: filters.sortBy,
        order: filters.order,
      });
      setTasks(res.data);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [filters.status, filters.priority, filters.sortBy, filters.order, debouncedSearch, showToast]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (taskData) => {
    const activeSearch = normalizeSearch(debouncedSearch);

    try {
      const res = await taskApi.create(taskData);
      // Keep the local list aligned with the same filter/search/sort rules as the server.
      setTasks((prev) => syncVisibleTasks([...prev, res.data], filters, activeSearch));
      showToast('Task created');
      return res.data;
    } catch (err) {
      showToast(err.fieldErrors ? 'Fix the highlighted fields' : err.message, 'error');
      throw err;
    }
  };

  const editTask = async (id, taskData) => {
    const activeSearch = normalizeSearch(debouncedSearch);

    try {
      const res = await taskApi.update(id, taskData);
      setTasks((prev) => syncVisibleTasks([...prev.filter((task) => task._id !== id), res.data], filters, activeSearch));
      showToast('Task updated');
      return res.data;
    } catch (err) {
      showToast(err.fieldErrors ? 'Fix the highlighted fields' : err.message, 'error');
      throw err;
    }
  };

  const removeTask = async (id) => {
    const prevTasks = tasks;
    setTasks((prev) => prev.filter((t) => t._id !== id)); // optimistic
    try {
      await taskApi.remove(id);
      showToast('Task deleted');
    } catch (err) {
      setTasks(prevTasks); // roll back
      showToast(err.message, 'error');
      throw err;
    }
  };

  const cycleStatus = async (task) => {
    const next = { todo: 'in-progress', 'in-progress': 'completed', completed: 'todo' }[task.status];
    await editTask(task._id, { ...task, status: next });
  };

  return { tasks, loading, filters, setFilters, addTask, editTask, removeTask, cycleStatus };
}
