import { createSupabaseBrowserClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

// GitHub OAuth callback — Supabase redirects here after the user
// approves the GitHub login. We exchange the code for a session
// and redirect back to wherever the user came from.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/packs";

  if (code) {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(`${origin}${next}`);
}
