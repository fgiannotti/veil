"use client";

import Link from "next/link";
import { useState } from "react";
import { apiErrorMessage } from "@/lib/api-errors";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(apiErrorMessage(json));
      setSent(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm space-y-6">
      <h1 className="text-xl font-semibold">Olvidé mi contraseña</h1>
      {sent ? (
        <p className="text-sm text-ink/70">
          Si hay una cuenta con ese email, te mandamos un enlace para elegir una
          contraseña nueva. Revisá también spam.
        </p>
      ) : (
        <form onSubmit={submit} className="card space-y-3">
          <div>
            <label className="label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button className="btn" disabled={loading} type="submit">
            {loading ? "Enviando..." : "Enviar enlace"}
          </button>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
        </form>
      )}
      <p className="text-center text-sm text-ink/70">
        <Link href="/login" className="underline">
          Volver a ingresar
        </Link>
      </p>
    </div>
  );
}
