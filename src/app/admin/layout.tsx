import { redirect } from "next/navigation";
import { AdminNav } from "@/components/AdminNav";
import { isAdmin } from "@/server/admin";
import { auth } from "@/server/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.profileId) redirect("/login?callbackUrl=/admin");
  if (!(await isAdmin(session.profileId))) redirect("/dashboard");

  return (
    <div className="mx-auto max-w-2xl py-8">
      <p className="mb-1 text-xs uppercase tracking-wide text-ink/50">Admin</p>
      <AdminNav />
      {children}
    </div>
  );
}
