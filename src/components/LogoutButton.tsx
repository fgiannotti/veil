"use client";

import { signOut } from "next-auth/react";

export function LogoutButton() {
  return (
    <button
      className="text-ink/70 hover:text-ink"
      type="button"
      onClick={() => signOut({ callbackUrl: "/" })}
    >
      salir
    </button>
  );
}
