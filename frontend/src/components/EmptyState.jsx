export default function EmptyState({ filtered }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-ink/15 py-16 text-center">
      <p className="font-display text-xl italic text-ink/70">
        {filtered ? 'Nothing matches these filters' : 'Nothing here yet'}
      </p>
      <p className="mt-1 text-sm text-ink/50">
        {filtered ? 'Try clearing a filter or search term.' : 'Add your first task to get moving.'}
      </p>
    </div>
  );
}
