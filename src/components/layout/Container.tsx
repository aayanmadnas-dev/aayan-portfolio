// src/components/layout/Container.tsx
// Reusable max-width container with responsive horizontal padding.

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

export function Container({ children, className = '', as: Tag = 'div' }: ContainerProps) {
  return (
    <Tag className={`container-content ${className}`}>
      {children}
    </Tag>
  );
}

