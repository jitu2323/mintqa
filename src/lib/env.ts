type EnvironmentStatus = { valid: true } | { valid: false; error: string };

/** Validate optional integrations without exposing their values to callers. */
export function getEnvironmentStatus(): EnvironmentStatus {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (Boolean(supabaseUrl) !== Boolean(supabaseAnonKey)) {
    return { valid: false, error: "Supabase configuration is partial; provide both URL and anon key or neither." };
  }

  if (supabaseUrl) {
    try {
      const parsed = new URL(supabaseUrl);
      if (parsed.protocol !== "https:" && parsed.hostname !== "localhost") {
        return { valid: false, error: "Supabase URL must use HTTPS outside local development." };
      }
    } catch {
      return { valid: false, error: "Supabase URL is not a valid URL." };
    }
  }

  return { valid: true };
}
