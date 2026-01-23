import { createClient } from "@supabase/supabase-js";

const supabaseURL: string | undefined =
  process.env.NEXT_PUBLIC_CHINATOWN_MARKET_DATABASE_SUPABASE_URL;
const supabaseAnonKey: string | undefined =
  process.env.NEXT_PUBLIC_CHINATOWN_MARKET_DATABASE_SUPABASE_ANON_KEY;

const chinatownMarketBaseAPI = createClient(supabaseURL!, supabaseAnonKey!);

export default chinatownMarketBaseAPI;
