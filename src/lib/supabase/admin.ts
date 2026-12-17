import { createClient } from "@supabase/supabase-js";
import { requireServiceRoleKey, requireSupabasePublicEnv } from "@/lib/env";

// Server-only client for privileged inserts (service request persistence) when RLS blocks anon.
export function createServiceRoleClient() {
  const { url } = requireSupabasePublicEnv();
  const serviceRole = requireServiceRoleKey();
  return createClient(url, serviceRole, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
