import nodemailer from "nodemailer";
import { getEnv } from "@/server/env";

let cached: nodemailer.Transporter | null = null;

function smtpTransportOptions() {
  const env = getEnv();
  const host = env.smtpHost;
  const port = env.smtpPort;
  const explicitSecure = env.smtpSecure;

  const secure =
    explicitSecure === "true"
      ? true
      : explicitSecure === "false"
        ? false
        : port === 465 || port === 2465;

  const useTls =
    host !== "localhost" && host !== "127.0.0.1" && (port === 587 || port === 2587 || port === 25);

  return {
    host,
    port,
    secure,
    ...(useTls ? { requireTLS: true } : {}),
    auth: env.smtpUser && env.smtpPass ? { user: env.smtpUser, pass: env.smtpPass } : undefined,
  };
}

function transporter() {
  if (cached) return cached;
  cached = nodemailer.createTransport(smtpTransportOptions());
  return cached;
}

export async function sendPasswordResetEmail(
  to: string,
  resetUrl: string,
): Promise<void> {
  const from = getEnv().smtpFrom;
  await transporter().sendMail({
    from,
    to,
    subject: "Restablecé tu contraseña de Bench",
    text: `Para elegir una contraseña nueva, abrí este enlace (vence en 1 hora):

${resetUrl}

Si no pediste este cambio, podés ignorar este email.

— Bench`,
    html: `<p>Para elegir una contraseña nueva, abrí este enlace. Vence en 1 hora.</p>
<p><a href="${resetUrl}">Restablecer contraseña</a></p>
<p style="color:#666;font-size:12px">Si no pediste este cambio, podés ignorar este email.</p>`,
  });
}

export async function sendGoogleAccountReminder(to: string): Promise<void> {
  const from = getEnv().smtpFrom;
  await transporter().sendMail({
    from,
    to,
    subject: "Tu cuenta de Bench usa Google",
    text: `Pediste restablecer la contraseña, pero esta cuenta entra con Google. Usá "Continuar con Google" en la pantalla de ingreso.

Si no pediste esto, podés ignorar este email.

— Bench`,
    html: `<p>Pediste restablecer la contraseña, pero esta cuenta entra con Google.</p>
<p>Usá <strong>Continuar con Google</strong> en la pantalla de ingreso.</p>
<p style="color:#666;font-size:12px">Si no pediste esto, podés ignorar este email.</p>`,
  });
}

export async function sendVerificationCode(to: string, code: string): Promise<void> {
  const from = getEnv().smtpFrom;
  await transporter().sendMail({
    from,
    to,
    subject: "Tu código de verificación de Bench",
    text: `Tu código de verificación de Bench es ${code}. Expira en 10 minutos.

Si no pediste este código, podés ignorar este email.

— Bench`,
    html: `<p>Tu código de verificación de Bench es <strong style="font-size:20px;letter-spacing:2px">${code}</strong>.</p>
<p>Expira en 10 minutos.</p>
<p style="color:#666;font-size:12px">Si no pediste este código, podés ignorar este email.</p>`,
  });
}
