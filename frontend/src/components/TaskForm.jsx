import { useState } from 'react';
import Button from './ui/Button';
import { Field, Input, TextArea, Select } from './ui/FormFields';

const EMPTY_TASK = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' };

const toDateInputValue = (isoDate) => (isoDate ? isoDate.slice(0, 10) : '');

export default function TaskForm({ initialData, onSubmit, onCancel, submitLabel = 'Create task' }) {
  const [form, setForm] = useState(
    initialData
      ? { ...EMPTY_TASK, ...initialData, dueDate: toDateInputValue(initialData.dueDate) }
      : EMPTY_TASK
  );
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    const title = form.title.trim();
    if (!title) next.title = 'Title is required';
    else if (title.length < 3) next.title = 'Title must be at least 3 characters';
    else if (title.length > 100) next.title = 'Title cannot exceed 100 characters';
    if (form.description.length > 500) next.description = 'Description cannot exceed 500 characters';
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit({ ...form, title: form.title.trim(), dueDate: form.dueDate || null });
    } catch (err) {
      if (err.fieldErrors) {
        const serverErrors = {};
        err.fieldErrors.forEach((fe) => {
          serverErrors[fe.field] = fe.message;
        });
        setErrors(serverErrors);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Field label="Title" htmlFor="title" error={errors.title}>
        <Input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Finish project report"
          maxLength={100}
          autoFocus
          error={errors.title}
        />
      </Field>
      <Field label="Description" htmlFor="description" error={errors.description}>
        <TextArea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          maxLength={500}
          placeholder="Optional details"
          error={errors.description}
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Status" htmlFor="status">
          <Select id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </Select>
        </Field>
        <Field label="Priority" htmlFor="priority">
          <Select id="priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
        </Field>
      </div>
      <Field label="Due date" htmlFor="dueDate">
        <Input id="dueDate" name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
      </Field>
      <div className="flex justify-end gap-3 pt-2">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Saving…' : submitLabel}
        </Button>
      </div>
    </form>
  );
}
