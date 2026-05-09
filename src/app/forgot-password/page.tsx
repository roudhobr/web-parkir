'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, ArrowLeft, Send, ShieldCheck } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/login`,
      });

      if (resetError) throw resetError;
      setIsSent(true);
    } catch (err: any) {
      console.error('Password reset failed', err);
      setError(err.message || 'Gagal mengirim instruksi pemulihan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="absolute top-0 left-0 w-full h-1 bg-red-100"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white p-10 rounded-[2.5rem] shadow-2xl border border-black-10 relative overflow-hidden"
      >
        {/* Background Accent */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-red-10 rounded-full blur-3xl opacity-50"></div>

        <Link href="/login" className="inline-flex items-center gap-2 text-black-40 hover:text-red-100 mb-8 transition-colors group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold uppercase tracking-widest">Kembali ke Login</span>
        </Link>

        {!isSent ? (
          <>
            <div className="mb-10 text-center md:text-left">
              <div className="w-16 h-16 bg-red-10 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck size={32} className="text-red-100" />
              </div>
              <h2 className="text-3xl font-bold text-black-100 mb-2 tracking-tight">Lupa Kata Sandi?</h2>
              <p className="text-black-50 uppercase text-[10px] font-bold tracking-widest mb-4">Pemulihan Akun Aman</p>
              <p className="text-black-60 leading-relaxed">
                Jangan khawatir. Masukkan email Anda dan kami akan mengirimkan instruksi untuk mengatur ulang kata sandi.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-10 border border-red-20 text-red-100 rounded-xl text-sm font-medium">
                  {error}
                </div>
              )}
              <div className="space-y-2">
                <label className="text-sm font-bold text-black-80 ml-1">Email Anda</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-black-30 group-focus-within:text-red-100">
                    <Mail size={20} />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="name@email.com"
                    className="w-full h-14 pl-12 pr-4 bg-white border-2 border-black-10 rounded-2xl focus:border-red-100 outline-none transition-all"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full h-14 bg-red-100 text-white rounded-2xl font-bold shadow-lg shadow-red-100/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Mengirim...' : 'Kirim Instruksi'} {!loading && <Send size={18} />}
              </motion.button>
            </form>
          </>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-8"
          >
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Send size={32} />
            </div>
            <h2 className="text-2xl font-bold mb-4">Email Terkirim!</h2>
            <p className="text-black-50 mb-8 leading-relaxed">
              Kami telah mengirimkan instruksi pemulihan ke <span className="text-black-100 font-bold">{email}</span>. Silakan periksa kotak masuk atau folder spam Anda.
            </p>
            <button 
              onClick={() => setIsSent(false)}
              className="text-red-100 font-bold hover:underline"
            >
              Tidak menerima email? Kirim ulang
            </button>
          </motion.div>
        )}

        <div className="mt-12 text-center text-[10px] text-black-30 font-bold uppercase tracking-[0.2em]">
          Vinix Seven Aurum Security
        </div>
      </motion.div>
    </div>
  );
}
