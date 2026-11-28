// src/components/layout/Section.tsx
// Reusable section wrapper with consistent vertical padding and id anchor.

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  background?: 'canvas' | 'surface';
}

export function Section({
  id,
  children,
  className = '',
  background = 'canvas',
}: SectionProps) {
  const bg = background === 'surface' ? 'bg-surface' : 'bg-canvas';

  return (
    <section id={id} className={`section-padding ${bg} ${className}`}>
      {children}
    </section>
  );
}

