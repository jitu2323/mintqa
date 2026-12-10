"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabasePublicEnv } from "./env";
import type { Database } from "./database.types";

export function createClient() {
  const env = getSupabasePublicEnv();
  if (!env) throw new Error("MintQA authentication is not configured yet.");
  return createBrowserClient<Database>(env.url, env.key);
}
