type EnvironmentStatus = {
  valid: true;
  supabaseConfigured: boolean;
} | {
  valid: false;
  supabaseConfigured: false;
  error: string;
};

/** Validate public integration configuration without exposing credential values. */
export function getEnvironmentStatus(): EnvironmentStatus {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (Boolean(supabaseUrl) !== Boolean(supabaseKey)) {
    return {
      valid: false,
      supabaseConfigured: false,
      error: "Supabase configuration is partial; provide both URL and publishable key or neither.",
    };
  }

  if (supabaseUrl) {
    try {
      const parsed = new URL(supabaseUrl);
      if (parsed.protocol !== "https:" && parsed.hostname !== "localhost") {
        return {
          valid: false,
          supabaseConfigured: false,
          error: "Supabase URL must use HTTPS outside local development.",
        };
      }
    } catch {
      return {
        valid: false,
        supabaseConfigured: false,
        error: "Supabase URL is not a valid URL.",
      };
    }
  }

  return { valid: true, supabaseConfigured: Boolean(supabaseUrl && supabaseKey) };
}
