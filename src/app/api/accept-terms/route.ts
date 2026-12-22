import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { TERMS_VERSION } from "@/lib/terms";

export async function POST() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const service = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const acceptedAt = new Date().toISOString();

  const { data: profile, error } = await service
    .from("profiles")
    .update({ terms_version: TERMS_VERSION, terms_accepted_at: acceptedAt })
    .eq("id", user.id)
    .select("email, role")
    .single();

  if (error) {
    console.error("[accept-terms] update error:", error);
    return NextResponse.json({ error: "Could not record acceptance" }, { status: 500 });
  }

  await service.from("audit_logs").insert([{
    user_id: user.id,
    user_email: profile?.email ?? user.email,
    user_role: profile?.role ?? "student",
    action: "terms_accepted",
    resource: user.id,
    metadata: { terms_version: TERMS_VERSION, accepted_at: acceptedAt },
  }]);

  return NextResponse.json({ ok: true });
}
