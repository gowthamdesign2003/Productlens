import { NextResponse } from 'next/server';

import { createSupabaseAdminClient } from '@/lib/supabase';
import { saveAnalysisSchema } from '@/lib/validators';

export async function POST(request: Request) {
  try {
    const payload = saveAnalysisSchema.parse(await request.json());
    const supabase = createSupabaseAdminClient();

    const { data, error } = await supabase
      .from('analyses')
      .insert(payload)
      .select('id, created_at')
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return NextResponse.json({ record: data });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to save analysis.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
