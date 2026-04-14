import { createClient } from '@supabase/supabase-js';

import { getEnv } from '@/lib/env';

export function createSupabaseAdminClient() {
  return createClient(getEnv('supabaseUrl'), getEnv('supabaseServiceRoleKey'), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
