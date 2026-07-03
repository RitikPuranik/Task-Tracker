export default function Loader() {
  return (
    <div className="flex justify-center py-16" role="status" aria-label="Loading tasks">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-ink/10 border-t-pine" />
    </div>
  );
}
