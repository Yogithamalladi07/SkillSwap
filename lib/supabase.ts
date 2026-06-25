import { createClient } from "@supabase/supabase-js";

// Use valid-looking placeholders if environment variables are missing during cloud builds
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_URL !== ""
    ? process.env.NEXT_PUBLIC_SUPABASE_URL
    : "https://placeholder-project.supabase.co";

const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== ""
    ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    : "placeholder-key";

if (
  supabaseUrl.includes("placeholder-project") ||
  supabaseAnonKey.includes("placeholder-key")
) {
  console.warn(
    "Supabase credentials are not fully configured. " +
    "Falling back to local simulation mode."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
