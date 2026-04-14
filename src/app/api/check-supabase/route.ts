import { NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/supabase';

export async function GET() {
  const diagnostics = {
    supabase: { status: 'unknown', details: '' },
    reddit: { status: 'unknown', details: '' },
    openai: { status: 'unknown', details: '' }
  };

  // 1. Check Supabase
  try {
    const supabase = createSupabaseAdminClient();
    const { error: selectError } = await supabase.from('analyses').select('id').limit(1);

    if (selectError) {
      if (selectError.code === 'PGRST205') {
        diagnostics.supabase = { 
          status: 'error', 
          details: 'Table "analyses" missing. Please run the SQL in supabase/schema.sql in your dashboard.' 
        };
      } else {
        diagnostics.supabase = { status: 'error', details: selectError.message };
      }
    } else {
      diagnostics.supabase = { status: 'success', details: 'Connected and table exists.' };
    }
  } catch (err) {
    diagnostics.supabase = { status: 'error', details: err instanceof Error ? err.message : 'Unknown connection error' };
  }

  // 2. Check Reddit Keys
  const redditId = process.env.REDDIT_CLIENT_ID;
  const redditSecret = process.env.REDDIT_CLIENT_SECRET;
  if (!redditId || !redditSecret) {
    diagnostics.reddit = { status: 'error', details: 'Missing REDDIT_CLIENT_ID or REDDIT_CLIENT_SECRET in .env.local.' };
  } else {
    diagnostics.reddit = { status: 'success', details: 'Keys present.' };
  }

  // 3. Check OpenAI Key
  const openAiKey = process.env.OPENAI_API_KEY;
  if (!openAiKey) {
    diagnostics.openai = { status: 'error', details: 'Missing OPENAI_API_KEY in .env.local.' };
  } else {
    diagnostics.openai = { status: 'success', details: 'Key present.' };
  }

  const allOk = diagnostics.supabase.status === 'success' && 
                diagnostics.reddit.status === 'success' && 
                diagnostics.openai.status === 'success';

  return NextResponse.json({
    isOperational: allOk,
    diagnostics,
    fixInstructions: {
      supabase: 'Copy content of supabase/schema.sql and run it in Supabase SQL Editor.',
      reddit: 'Get a Client ID and Secret from https://www.reddit.com/prefs/apps and add to .env.local'
    }
  });
}
