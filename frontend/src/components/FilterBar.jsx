import { Search } from 'lucide-react';
import { Select } from './ui/FormFields';

export default function FilterBar({ filters, onChange }) {
  const update = (key) => (e) => onChange({ ...filters, [key]: e.target.value });

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink/35" />
        <input
          value={filters.search}
          onChange={update('search')}
          placeholder="Search tasks by title"
          aria-label="Search tasks"
          className="w-full rounded-lg border border-ink/15 bg-white py-2 pr-3 pl-9 text-sm text-ink outline-none focus:ring-2 focus:ring-pine"
        />
      </div>
      <Select value={filters.status} onChange={update('status')} aria-label="Filter by status" className="sm:w-40">
        <option value="">All statuses</option>
        <option value="todo">To do</option>
        <option value="in-progress">In progress</option>
        <option value="completed">Completed</option>
      </Select>
      <Select value={filters.priority} onChange={update('priority')} aria-label="Filter by priority" className="sm:w-36">
        <option value="">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </Select>
      <Select
        value={`${filters.sortBy}:${filters.order}`}
        onChange={(e) => {
          const [sortBy, order] = e.target.value.split(':');
          onChange({ ...filters, sortBy, order });
        }}
        aria-label="Sort tasks"
        className="sm:w-44"
      >
        <option value="createdAt:desc">Newest first</option>
        <option value="createdAt:asc">Oldest first</option>
        <option value="dueDate:asc">Due date</option>
        <option value="priority:desc">Priority: high to low</option>
        <option value="title:asc">Title: A to Z</option>
      </Select>
    </div>
  );
}
