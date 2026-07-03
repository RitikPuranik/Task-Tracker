import { useState } from 'react';
import { Plus, LogOut } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { useAuth } from '../context/AuthContext';
import FilterBar from '../components/FilterBar';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import Modal from '../components/Modal';
import Loader from '../components/Loader';
import Button from '../components/ui/Button';

export default function Dashboard() {
  const { tasks, loading, filters, setFilters, addTask, editTask, removeTask, cycleStatus } = useTasks();
  const { user, logout } = useAuth();
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const openCreate = () => {
    setEditingTask(null);
    setFormOpen(true);
  };
  const openEdit = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleSubmit = async (data) => {
    if (editingTask) await editTask(editingTask._id, data);
    else await addTask(data);
    setFormOpen(false);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    await removeTask(deletingTask._id).catch(() => {});
    setIsDeleting(false);
    setDeletingTask(null);
  };

  const hasActiveFilters = Boolean(filters.status || filters.priority || filters.search);
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-ink/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-pine" aria-hidden="true" />
            <div>
              <h1 className="font-display text-2xl leading-none italic text-ink">Task Tracker</h1>
              <p className="mt-1 text-xs text-ink/50">
                Welcome, {user?.name || 'User'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={openCreate}>
              <Plus size={16} /> New task
            </Button>
            <button onClick={logout} className="p-2 text-ink/60 hover:text-clay transition-colors" aria-label="Log out">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6">
        <FilterBar filters={filters} onChange={setFilters} />
        {loading ? (
          <Loader />
        ) : (
          <TaskList
            tasks={tasks}
            hasActiveFilters={hasActiveFilters}
            onEdit={openEdit}
            onDelete={setDeletingTask}
            onCycleStatus={cycleStatus}
          />
        )}
      </main>

      <Modal isOpen={formOpen} onClose={() => setFormOpen(false)} title={editingTask ? 'Edit task' : 'New task'}>
        <TaskForm
          initialData={editingTask}
          onSubmit={handleSubmit}
          onCancel={() => setFormOpen(false)}
          submitLabel={editingTask ? 'Save changes' : 'Create task'}
        />
      </Modal>

      <Modal isOpen={!!deletingTask} onClose={() => setDeletingTask(null)} title="Delete task">
        <p className="mb-6 text-sm text-ink/70">
          "<span className="font-medium text-ink">{deletingTask?.title}</span>" will be removed for good.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeletingTask(null)} disabled={isDeleting}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
