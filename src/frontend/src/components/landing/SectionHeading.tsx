interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  heading,
  description,
  align = 'center',
  className = ''
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';
  const maxWidthClass = align === 'center' ? 'mx-auto' : '';

  return (
    <div className={`space-y-4 ${alignClass} ${className}`}>
      {eyebrow && (
        <p className="text-sm font-medium tracking-wider uppercase text-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-foreground leading-tight">
        {heading}
      </h2>
      {description && (
        <p className={`text-lg text-muted-foreground max-w-2xl leading-relaxed ${maxWidthClass}`}>
          {description}
        </p>
      )}
    </div>
  );
}
