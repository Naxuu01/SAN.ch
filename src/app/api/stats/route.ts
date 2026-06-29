import { createClient } from "@supabase/supabase-js";

export const runtime = "edge";
export const revalidate = 60; // cache 60s

export async function GET() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const [actionsRes, conversationsRes, tenantsRes] = await Promise.all([
      supabase.from("actions_log").select("*", { count: "exact", head: true }),
      supabase.from("conversations").select("*", { count: "exact", head: true }),
      supabase.from("tenants").select("*", { count: "exact", head: true }).eq("active", true),
    ]);

    return Response.json(
      {
        actions: actionsRes.count ?? 0,
        conversations: conversationsRes.count ?? 0,
        clients: tenantsRes.count ?? 0,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
        },
      }
    );
  } catch {
    // Graceful fallback — never block the page render
    return Response.json({ actions: 0, conversations: 0, clients: 0 });
  }
}
