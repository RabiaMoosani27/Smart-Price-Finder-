'use client';

interface SkeletonLoaderProps {
  className?: string;
  pulses?: number;
}

export function SkeletonLoader({
  className = 'h-4 w-full',
  pulses = 3,
}: SkeletonLoaderProps) {
  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: pulses }).map((_, i) => (
        <div
          key={i}
          className={`skeleton ${className}`}
          style={{ animationDelay: `${i * 120}ms` }}
        />
      ))}
    </div>
  );
}
