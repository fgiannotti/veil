import { NextResponse } from "next/server";
import { auth } from "@/server/auth";
import { getCurrentCompany } from "@/server/verification";

export async function GET() {
  const session = await auth();
  if (!session?.profileId) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  const domain = await getCurrentCompany(session.profileId);
  return NextResponse.json({ domain });
}
