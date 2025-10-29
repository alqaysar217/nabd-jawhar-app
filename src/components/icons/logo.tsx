import { HeartPulse } from 'lucide-react';
import Link from 'next/link';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <HeartPulse className="h-8 w-8 text-primary" />
      <span className="text-2xl font-bold font-headline text-foreground">
        نبض جوار
      </span>
    </Link>
  );
}
