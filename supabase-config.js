// Supabase connection.
// The publishable key is SAFE to keep in front-end code. Your data is protected by
// Row Level Security rules in the database. NEVER put a secret/service_role key here.
const SUPABASE_URL = "https://vukzuokuzfsttgnsujgm.supabase.co";
const SUPABASE_KEY = "sb_publishable_mVjrPZ4wE8Ez-K-wNLWmSg_8HsLHcYR";

// "db" is our connection. (Don't name it "supabase", the library already uses that name.)
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
