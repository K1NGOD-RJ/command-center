import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// null until .env is filled in, so the app can show a setup screen instead of crashing
export const supabase = url && key ? createClient(url, key) : null
