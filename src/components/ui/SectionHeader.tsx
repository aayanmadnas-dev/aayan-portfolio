// src/components/ui/SectionHeader.tsx
// Reusable section header with label + heading + optional subtext.

interface SectionHeaderProps {
  label: string;
  heading: string;
  subtext?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  label,
  heading,
  subtext,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-3 mb-12 ${alignClass} ${className}`}>
      <span className="section-label">{label}</span>
      <h2 className="section-heading">{heading}</h2>
      {subtext && (
        <p className="text-ink-500 text-base sm:text-lg max-w-2xl leading-relaxed mt-1">
          {subtext}
        </p>
      )}
    </div>
  );
}

