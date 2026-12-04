import Link from 'next/link';
import { cn } from '@/lib/utils';

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/logo.jpg"
      alt="BlackTuf Technologies"
      className={cn('h-9 w-9 rounded-xl object-cover', className)}
      width={36}
      height={36}
    />
  );
}

export function Logo({
  href = '/',
  compact = false,
  className,
}: {
  href?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="BlackTuf Technologies — home"
      className={cn(
        'group inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background',
        className
      )}
    >
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:rotate-[-4deg] group-hover:scale-105" />
      <span className={cn('flex flex-col leading-none', compact && 'hidden sm:flex')}>
        <span className="font-display text-[1.15rem] font-semibold tracking-[-0.04em] text-white">
          Black<span className="text-accent">Tuf</span>
        </span>
        <span className="mt-1 text-[0.56rem] font-semibold uppercase tracking-[0.34em] text-ink-faint">
          Technologies
        </span>
      </span>
    </Link>
  );
}
