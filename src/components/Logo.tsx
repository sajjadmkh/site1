type LogoProps = {
  tone?: 'light' | 'dark';
  className?: string;
};

/**
 * Header lockup: the original Farvardin mark (unmodified red artwork) on a
 * bone plate, next to the Persian wordmark.
 */
export function Logo({ tone = 'dark', className = '' }: LogoProps) {
  const main = tone === 'light' ? 'text-bone' : 'text-ink';
  const sub = tone === 'light' ? 'text-bone/55' : 'text-stone';

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span className="grid size-11 shrink-0 place-items-center rounded-[3px] bg-bone ring-1 ring-ink/5">
        <img
          src="/brand/logo-mark.png"
          alt=""
          width={512}
          height={512}
          className="size-8"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`text-[1.02rem] font-extrabold tracking-tight ${main}`}>
          سنگبری فروردین
        </span>
        <span
          className={`mt-1.5 text-[9px] font-semibold tracking-[0.22em] ${sub}`}
          dir="ltr"
        >
          FARVARDIN STONE
        </span>
      </span>
    </span>
  );
}

/** The complete original logo (mark + FARVARDIN STONE), used in the footer. */
export function LogoFull({ className = '' }: { className?: string }) {
  return (
    <img
      src="/brand/logo.png"
      alt="لوگوی سنگبری فروردین — Farvardin Stone"
      width={760}
      height={521}
      className={`w-auto ${className}`}
    />
  );
}
