import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cómo funciona",
  description:
    "Cómo Bench verifica emails laborales, publica sueldos anónimos y arma benchmarks salariales reales para el mercado tech en Argentina.",
  alternates: { canonical: "/como-funciona" },
  openGraph: {
    title: `Cómo funciona | ${SITE_NAME}`,
    description:
      "Verificación laboral, sueldos anónimos y benchmarks del mercado tech argentino.",
    url: "/como-funciona",
  },
};

const STEPS = [
  {
    title: "Creá tu cuenta",
    body: "Registrate con un email personal. Bench es para profesionales que quieren entender su sueldo en contexto de mercado, no para reclutadores ni scrapers.",
  },
  {
    title: "Verificá tu email laboral",
    body: "Confirmamos que trabajás en una empresa conocida con un código enviado a tu correo corporativo. Así los benchmarks se basan en gente real, no en datos inventados.",
  },
  {
    title: "Publicá tu sueldo (anónimo)",
    body: "Cargás rol, seniority, sueldo neto y periodo. Tu identidad no se muestra: solo entra al agregado de la empresa y del mercado.",
  },
  {
    title: "Compará con el mercado",
    body: "Con al menos un sueldo publicado ves medianas, percentiles y dónde queda tu empresa frente al resto. También podés usar la calculadora pública de dólar blue e IPC sin cuenta.",
  },
] as const;

const FAQ = [
  {
    q: "¿Los sueldos son públicos?",
    a: "No. Nadie ve el sueldo individual de otra persona. Solo se muestran agregados (medianas, percentiles, distribución) cuando hay suficientes datos.",
  },
  {
    q: "¿Para qué sirve la calculadora de la home?",
    a: "Para traducir un sueldo neto en pesos a dólares blue y a pesos ajustados por IPC. Así ves si tu poder adquisitivo subió o bajó en el tiempo, sin necesidad de registrarte.",
  },
  {
    q: "¿Qué empresas están incluidas?",
    a: "Empresas con dominio laboral conocido (sobre todo tech y productos digitales en Argentina). Podés ver el listado en Empresas verificadas.",
  },
  {
    q: "¿Bench es gratis?",
    a: "Sí. La calculadora es pública y los benchmarks están disponibles para perfiles verificados que aportan su sueldo.",
  },
] as const;

export default function ComoFuncionaPage() {
  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight">Cómo funciona Bench</h1>
        <p className="max-w-prose text-sm text-ink/70">
          Bench es una plataforma de sueldos verificados para el mercado laboral
          argentino. El objetivo: que puedas comparar tu compensación con datos
          reales, no con rumores de Twitter ni encuestas anónimas sin filtro.
        </p>
      </header>

      <section className="space-y-4" aria-labelledby="pasos-heading">
        <h2 id="pasos-heading" className="text-lg font-semibold">
          Paso a paso
        </h2>
        <ol className="space-y-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-3">
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-medium text-white"
                aria-hidden
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-sm font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-ink/70">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-4" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-lg font-semibold">
          Preguntas frecuentes
        </h2>
        <dl className="space-y-4">
          {FAQ.map((item) => (
            <div key={item.q}>
              <dt className="text-sm font-semibold">{item.q}</dt>
              <dd className="mt-1 text-sm text-ink/70">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-wrap gap-3 border-t border-ink/10 pt-6">
        <Link href="/signup" className="btn">
          Crear cuenta
        </Link>
        <Link href="/companies" className="btn-secondary">
          Ver empresas
        </Link>
        <Link href="/" className="btn-secondary">
          Ir a la calculadora
        </Link>
      </section>
    </article>
  );
}
