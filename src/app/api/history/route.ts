import { NextResponse } from 'next/server';

import { createSupabaseAdminClient } from '@/lib/supabase';
import type { SavedAnalysis } from '@/lib/types';

export async function GET() {
  try {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from('analyses')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return NextResponse.json({ records: (data ?? []) as SavedAnalysis[] });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to fetch analysis history.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
