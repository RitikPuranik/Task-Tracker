export function Field({ label, error, htmlFor, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink/80">
        {label}
      </label>
      {children}
      {error && <span className="text-xs text-clay">{error}</span>}
    </div>
  );
}

const fieldBase =
  'rounded-lg border bg-white px-3 py-2 text-sm text-ink outline-none transition-colors focus:ring-2 focus:ring-pine disabled:opacity-50';

export function Input({ error, className = '', ...props }) {
  return (
    <input className={`${fieldBase} ${error ? 'border-clay' : 'border-ink/15'} ${className}`} {...props} />
  );
}

export function TextArea({ error, className = '', ...props }) {
  return (
    <textarea
      className={`${fieldBase} resize-none ${error ? 'border-clay' : 'border-ink/15'} ${className}`}
      {...props}
    />
  );
}

export function Select({ error, className = '', children, ...props }) {
  return (
    <select className={`${fieldBase} ${error ? 'border-clay' : 'border-ink/15'} ${className}`} {...props}>
      {children}
    </select>
  );
}
