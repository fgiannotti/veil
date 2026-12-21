import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { auth } from "@/server/auth";
import {
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: "oaX3VpGzdsV7_UR7LbnqaIXq1NhvH0Z1etjT3T4JYNU",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0f",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const year = new Date().getFullYear();

  return (
    <html lang="es">
      <body className="min-h-screen">
        <SiteHeader loggedIn={Boolean(session?.profileId)} isAdmin={Boolean(session?.isAdmin)} />
        <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>
        <footer className="mx-auto max-w-3xl space-y-3 px-4 py-8 text-xs text-ink/50">
          <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Pie de página">
            <Link href="/como-funciona" className="hover:text-ink">
              Cómo funciona
            </Link>
            <Link href="/companies" className="hover:text-ink">
              Empresas
            </Link>
            <Link href="/signup" className="hover:text-ink">
              Registrarse
            </Link>
          </nav>
          <p>© {SITE_NAME} {year}</p>
        </footer>
      </body>
    </html>
  );
}
