'use client';

export default function ProductError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <h2 className="text-xl font-semibold text-white">Product error</h2>
      <p className="mt-2 text-[var(--text-secondary)]">
        Could not load this product page.
      </p>
      <button
        type="button"
        onClick={reset}
        className="gradient-btn mt-6 px-6 py-3 font-medium"
      >
        Retry
      </button>
    </div>
  );
}
