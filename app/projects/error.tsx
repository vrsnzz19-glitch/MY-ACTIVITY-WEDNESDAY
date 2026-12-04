"use client";

export default function ProjectsError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const message =
    error instanceof Error ? error.message : "An unexpected error occurred.";

  return (
    <section className="mx-auto max-w-3xl space-y-4 px-8 py-6" role="alert">
      <h2 className="text-2xl font-semibold">Something went wrong</h2>
      <p>{message}</p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
      >
        Try again
      </button>
    </section>
  );
}
