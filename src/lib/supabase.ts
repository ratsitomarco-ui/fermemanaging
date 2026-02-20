import { createClient } from '@supabase/supabase-js';

// Use hardcoded fallbacks directly to ensure the client is always initialized
const supabaseUrl = 'https://tjxxanzvmqajgotmgqpa.supabase.co';
const supabaseAnonKey = 'sb_publishable_DNbp_rRHYWyzkWq8dlzaeA_ftCPLepi';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
