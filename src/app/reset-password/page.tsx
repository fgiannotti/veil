import { Suspense } from "react";
import { ResetPasswordForm } from "./ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <div className="mx-auto max-w-sm space-y-6">
      <h1 className="text-xl font-semibold">Nueva contraseña</h1>
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
