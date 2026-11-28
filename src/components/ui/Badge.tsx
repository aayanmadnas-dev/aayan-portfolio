// src/components/ui/Badge.tsx
// Small category / tag badge.

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'muted';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants: Record<string, string> = {
    default: 'bg-surface text-ink-700 border border-border',
    accent:  'bg-accent-light text-accent border border-accent-border',
    muted:   'bg-surface text-ink-500 border border-border',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

