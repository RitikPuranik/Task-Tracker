const variants = {
  primary: 'bg-pine text-white hover:bg-pine/90 focus-visible:ring-pine',
  secondary: 'bg-white text-ink border border-ink/15 hover:bg-paper focus-visible:ring-ink/30',
  danger: 'bg-clay text-white hover:bg-clay/90 focus-visible:ring-clay',
  ghost: 'text-ink/50 hover:bg-ink/5 focus-visible:ring-ink/30',
};

export default function Button({ variant = 'primary', className = '', children, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
