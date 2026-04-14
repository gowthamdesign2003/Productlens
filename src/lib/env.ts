const requiredKeys = {
  redditClientId: 'REDDIT_CLIENT_ID',
  redditClientSecret: 'REDDIT_CLIENT_SECRET',
  openAiApiKey: 'OPENAI_API_KEY',
  supabaseUrl: 'SUPABASE_URL',
  supabaseServiceRoleKey: 'SUPABASE_SERVICE_ROLE_KEY',
} as const;

export function getEnv(key: keyof typeof requiredKeys) {
  const envKey = requiredKeys[key];
  const value = process.env[envKey];

  if (!value) {
    throw new Error(`Missing environment variable: ${envKey}`);
  }

  return value;
}

export function getOpenAiModel() {
  return process.env.OPENAI_MODEL || 'gpt-4.1-mini';
}
