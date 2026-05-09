import { createClient } from '@supabase/supabase-js';

// Ambil nilai dari environment variables dan bersihkan spasi serta karakter aneh
const rawUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
const rawKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();

let supabaseUrl = rawUrl;
const supabaseAnonKey = rawKey;

// Bersihkan URL jika user memasukkan endpoint REST secara tidak sengaja
if (supabaseUrl.includes('/rest/v1')) {
  supabaseUrl = supabaseUrl.split('/rest/v1')[0];
}

// Hapus trailing slash
supabaseUrl = supabaseUrl.replace(/\/+$/, "");

// Pastikan ada skema https://
const finalUrl = supabaseUrl?.startsWith('http') 
  ? supabaseUrl 
  : 'https://placeholder-project.supabase.co';

if (!rawUrl || !rawUrl.startsWith('http')) {
  console.warn('Supabase URL tidak valid. Pastikan NEXT_PUBLIC_SUPABASE_URL sudah diatur.');
}

export const supabase = createClient(finalUrl, supabaseAnonKey || 'placeholder-key');
