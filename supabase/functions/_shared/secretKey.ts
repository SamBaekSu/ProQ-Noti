export function getSecretKey(): string {
  const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}');
  if (typeof keys.default !== 'string' || !keys.default) {
    throw new Error('Missing default key in SUPABASE_SECRET_KEYS');
  }
  return keys.default;
}
