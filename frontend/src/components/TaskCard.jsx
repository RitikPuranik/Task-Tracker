import { Pencil, Trash2, Calendar, Check } from 'lucide-react';

const PRIORITY_BORDER = {
  high: 'border-l-clay',
  medium: 'border-l-amber',
  low: 'border-l-sage',
};

const STATUS_LABEL = {
  todo: 'Mark as in progress',
  'in-progress': 'Mark as completed',
  completed: 'Mark as to-do',
};

const dueDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

const padDatePart = (value) => String(value).padStart(2, '0');

const toStoredDateKey = (value) => {
  const date = new Date(value);
  return `${date.getUTCFullYear()}-${padDatePart(date.getUTCMonth() + 1)}-${padDatePart(date.getUTCDate())}`;
};

const getTodayKey = () => {
  const today = new Date();
  return `${today.getFullYear()}-${padDatePart(today.getMonth() + 1)}-${padDatePart(today.getDate())}`;
};

function StatusRing({ status, onClick }) {
  const ringClass =
    status === 'completed'
      ? 'border-pine bg-pine'
      : status === 'in-progress'
        ? 'border-pine border-dashed bg-transparent'
        : 'border-ink/25 bg-transparent';

  return (
    <button
      onClick={onClick}
      aria-label={STATUS_LABEL[status]}
      title={STATUS_LABEL[status]}
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 ${ringClass}`}
    >
      {status === 'completed' && <Check size={12} className="text-white" strokeWidth={3} />}
    </button>
  );
}

export default function TaskCard({ task, onEdit, onDelete, onCycleStatus }) {
  const isOverdue = task.dueDate && task.status !== 'completed' && toStoredDateKey(task.dueDate) < getTodayKey();

  return (
    <div
      className={`group relative flex flex-col gap-3 rounded-xl border-l-4 bg-white p-4 shadow-sm ring-1 ring-ink/5 transition-shadow hover:shadow-md ${PRIORITY_BORDER[task.priority]}`}
    >
      <div className="flex items-start gap-3">
        <StatusRing status={task.status} onClick={() => onCycleStatus(task)} />
        <div className="min-w-0 flex-1">
          <h3
            className={`break-words font-semibold text-ink ${task.status === 'completed' ? 'text-ink/40 line-through' : ''}`}
          >
            {task.title}
          </h3>
          {task.description && <p className="mt-1 line-clamp-2 text-sm text-ink/55">{task.description}</p>}
        </div>
        <div className="flex shrink-0 gap-1 opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
          <button
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            className="rounded-md p-1.5 text-ink/40 hover:bg-pine-soft hover:text-pine focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => onDelete(task)}
            aria-label="Delete task"
            className="rounded-md p-1.5 text-ink/40 hover:bg-clay/10 hover:text-clay focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-3 pl-8 text-xs text-ink/50">
        <span className="capitalize">{task.priority} priority</span>
        {task.dueDate && (
          <span className={`inline-flex items-center gap-1 ${isOverdue ? 'font-medium text-clay' : ''}`}>
            <Calendar size={12} />
            {dueDateFormatter.format(new Date(task.dueDate))}
            {isOverdue && ' · overdue'}
          </span>
        )}
      </div>
    </div>
  );
}
