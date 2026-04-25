'use client';

export default function SearchError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <h2 className="text-xl font-semibold text-white">Search error</h2>
      <p className="mt-2 text-[var(--text-secondary)]">
        Something went wrong loading results.
      </p>
      <button
        type="button"
        onClick={reset}
        className="gradient-btn mt-6 px-6 py-3 font-medium"
      >
        Try again
      </button>
    </div>
  );
}
