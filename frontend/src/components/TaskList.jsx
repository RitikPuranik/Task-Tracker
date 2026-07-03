import TaskCard from './TaskCard';
import EmptyState from './EmptyState';

export default function TaskList({ tasks, hasActiveFilters, onEdit, onDelete, onCycleStatus }) {
  if (!tasks.length) return <EmptyState filtered={hasActiveFilters} />;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} onCycleStatus={onCycleStatus} />
      ))}
    </div>
  );
}
