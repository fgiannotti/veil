"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-md space-y-4 py-8">
      <h1 className="text-xl font-semibold">Algo salió mal</h1>
      <p className="text-sm text-ink/70">
        No pudimos cargar esta página. Probá de nuevo en un momento.
      </p>
      <button className="btn" type="button" onClick={() => reset()}>
        Reintentar
      </button>
    </div>
  );
}
