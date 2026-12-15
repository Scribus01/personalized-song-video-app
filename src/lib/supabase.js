import { createClient } from '@supabase/supabase-js';

const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  'https://tszwsromotvhplewigwv.supabase.co';
const key =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'sb_publishable_6R9nqjD2BuIqaZigtcyVXA_hifkJMsZ';

export const supabase = createClient(url, key);
