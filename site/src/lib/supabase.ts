import { createBrowserClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Browser client — used in "use client" components.
// Persists the session in localStorage and handles the OAuth token exchange.
// Call this inside a component or hook, not at module level, to avoid
// instantiating it during server-side rendering.
export function createSupabaseBrowserClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

// Server client — used in API routes and server-side data fetchers (registry.ts).
// Stateless: no cookie or session handling, anon key only.
// Safe to call at module level on the server.
export function createSupabaseServerClient() {
  return createClient(supabaseUrl, supabaseAnonKey);
}
