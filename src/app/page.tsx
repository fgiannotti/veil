import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorForm } from "@/components/CalculatorForm";
import { auth } from "@/server/auth";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} | ${SITE_TAGLINE}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    url: "/",
  },
};

export default async function HomePage() {
  const session = await auth();

  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-2xl font-semibold tracking-tight">
          ¿Cuánto vale realmente tu sueldo?
        </h1>
        <p className="mt-2 max-w-prose text-sm text-ink/70">
          Convertí tu sueldo neto en pesos a dólares blue y pesos ajustados por IPC
          para que veas cuánto poder adquisitivo ganaste o perdiste. Los profesionales
          verificados también pueden cargar su sueldo para compararte con los benchmarks.
        </p>
      </section>
      <CalculatorForm loggedIn={Boolean(session?.profileId)} />
      <section className="space-y-2 border-t border-ink/10 pt-6" aria-labelledby="mas-heading">
        <h2 id="mas-heading" className="text-sm font-semibold">
          Más que una calculadora
        </h2>
        <p className="max-w-prose text-sm text-ink/70">
          Bench también publica benchmarks salariales de empresas verificadas del
          mercado tech argentino.{" "}
          <Link href="/como-funciona" className="underline hover:text-ink">
            Cómo funciona
          </Link>
          {" · "}
          <Link href="/companies" className="underline hover:text-ink">
            Empresas verificadas
          </Link>
        </p>
      </section>
    </div>
  );
}
