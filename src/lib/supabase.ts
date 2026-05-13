import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Missing Supabase environment variables. Please check your .env.local file. ' +
    'Functionality related to Supabase will be limited.'
  );
}

// Properly typed Supabase client
// Note: You can generate types using Supabase CLI: 
// npx supabase gen types typescript --project-id your-id > src/types/supabase.ts
// Then import and use: createClient<Database>(...)
export const supabase = createClient(
  supabaseUrl || 'https://placeholder-url.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);
