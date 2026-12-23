import Image from "next/image";
import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";

export function SiteHeader({ loggedIn, isAdmin }: { loggedIn: boolean; isAdmin: boolean }) {
  return (
    <header className="border-b border-ink/10 bg-white">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
        <Link href="/" className="inline-flex shrink-0 items-center gap-2 font-semibold tracking-tight text-ink">
          <Image src="/icon-192.svg" alt="" width={28} height={28} unoptimized className="h-7 w-7" />
          bench
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm">
          {loggedIn ? (
            <>
              <Link href="/dashboard" className="text-ink/70 hover:text-ink">
                mi panel
              </Link>
              <Link href="/salaries/new" className="text-ink/70 hover:text-ink">
                cargar sueldo
              </Link>
              <Link href="/benchmark" className="text-ink/70 hover:text-ink">
                benchmark
              </Link>
              <Link href="/companies" className="text-ink/70 hover:text-ink">
                empresas
              </Link>
              {isAdmin ? (
                <Link href="/admin/domains" className="text-ink/70 hover:text-ink">
                  admin
                </Link>
              ) : null}
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/how-it-works" className="text-ink/70 hover:text-ink">
                cómo funciona
              </Link>
              <Link href="/companies" className="text-ink/70 hover:text-ink">
                empresas
              </Link>
              <Link href="/login" className="text-ink/70 hover:text-ink">
                ingresar
              </Link>
              <Link href="/signup" className="btn">
                registrarse
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
