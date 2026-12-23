import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md space-y-4 py-8">
      <h1 className="text-xl font-semibold">Página no encontrada</h1>
      <p className="text-sm text-ink/70">Esa dirección no existe en Bench.</p>
      <Link href="/" className="btn inline-block">
        Ir a la calculadora
      </Link>
    </div>
  );
}
