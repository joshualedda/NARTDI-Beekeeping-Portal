import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mvinlphmwxwhetnilrzf.supabase.co';
const supabaseAnonKey = 'sb_publishable_7nQkMIXyi1vtIdTjU3bmBA_cGMqsZaZ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
