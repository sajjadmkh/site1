type LogoProps = {
  tone?: 'light' | 'dark';
  className?: string;
};

/**
 * Text mark of the factory. Kept as a standalone component so the header can
 * later swap this mark for a Three.js / React Three Fiber version.
 */
export function Logo({ tone = 'dark', className = '' }: LogoProps) {
  const main = tone === 'light' ? 'text-bone' : 'text-brown';
  const sub = tone === 'light' ? 'text-bone/60' : 'text-brown/55';

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 56 44"
        aria-hidden="true"
        className={`h-9 w-11 shrink-0 ${main}`}
        fill="none"
      >
        <path
          d="M3 36 17 11l14 25Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M28 36 38 18l14 18Z"
          stroke="#B9945B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M6 41h44" stroke="#B9945B" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`text-[1.02rem] font-extrabold tracking-tight ${main}`}>
          سنگبری فروردین
        </span>
        <span className={`mt-1.5 text-[9px] font-semibold tracking-[0.22em] ${sub}`} dir="ltr">
          FARVARDIN STONE
        </span>
      </span>
    </span>
  );
}
