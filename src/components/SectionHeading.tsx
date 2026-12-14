type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: 'light' | 'dark';
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const titleColor = tone === 'light' ? 'text-bone' : 'text-brown';
  const subtitleColor = tone === 'light' ? 'text-bone/65' : 'text-brown/65';

  return (
    <div className={`max-w-2xl ${className}`}>
      <p className={`eyebrow ${tone === 'light' ? 'eyebrow-light' : ''}`}>{eyebrow}</p>
      <h2
        className={`mt-5 text-[clamp(1.8rem,4vw,3rem)] font-black leading-[1.2] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-[0.95rem] leading-relaxed sm:text-base ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
