import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://erufwudwakbmgiagnbec.supabase.co";

const supabaseAnonKey =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVydWZ3dWR3YWtibWdpYWduYmVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5NzcyODEsImV4cCI6MjA5ODU1MzI4MX0.fOVIOtHVOdSdRK8bFR8uMmM4BBMIiAqqdt2JsRDM3Z4";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);