interface SectionDividerProps {
  variant?: 'gradient' | 'subtle' | 'none';
  className?: string;
}

export default function SectionDivider({ variant = 'gradient', className = '' }: SectionDividerProps) {
  if (variant === 'none') return null;

  if (variant === 'gradient') {
    return (
      <div className={`h-24 bg-gradient-to-b from-transparent via-primary/5 to-transparent ${className}`} />
    );
  }

  return (
    <div className={`py-12 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-xs mx-auto border-t border-border/50" />
      </div>
    </div>
  );
}
