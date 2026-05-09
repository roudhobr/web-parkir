'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const isKeyLikelyInvalid = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim().length < 50;
      if (isKeyLikelyInvalid) {
        throw new Error('Supabase Anon Key tampaknya tidak valid (terlalu pendek).');
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (signInError) throw signInError;
      router.push('/');
    } catch (err: any) {
      console.error('Login failed', err);
      if (err.message === 'Failed to fetch') {
        setError('Gagal menghubungi server Supabase. Periksa URL Proyek Anda.');
      } else {
        setError(err.message || 'Login gagal. Silakan periksa kredensial Anda.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-10 flex flex-col md:flex-row font-sans selection:bg-accent-20 selection:text-accent-90">
      {/* Visual Side (Left) - Enhanced with subtle texture and better typography */}
      <div className="hidden md:flex flex-[1.4] bg-brand-100 items-center justify-center p-16 text-white relative overflow-hidden">
        {/* Decorative Grid Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-accent-100 rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent-90 rounded-full blur-[120px] opacity-10"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center max-w-xl"
        >
          <div className="mb-12 flex justify-center">
            <motion.div 
              whileHover={{ rotate: 5, scale: 1.05 }}
              className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl"
            >
               <img src="https://api.iconify.design/heroicons:shield-check-solid.svg?color=%23dc2626" className="w-16 h-16" alt="Logo" />
            </motion.div>
          </div>
          <h1 className="text-6xl font-black mb-8 tracking-tighter leading-[0.95] uppercase">
            Ketertiban <br/> <span className="text-accent-100">Tanpa</span> Batas
          </h1>
          <p className="text-xl text-brand-20/80 leading-relaxed font-medium mb-12">
            Membangun ekosistem pelaporan parkir liar yang transparan, cerdas, dan responsif untuk kenyamanan bersama.
          </p>
          
          <div className="flex justify-center items-center gap-8 pt-8 border-t border-white/10">
            <div className="text-center">
               <p className="text-3xl font-black text-white">1.2K+</p>
               <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Laporan Valid</p>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div className="text-center">
               <p className="text-3xl font-black text-white">98%</p>
               <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Penyelesaian</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Login Side (Right) - Clean, Minimalist surface */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-16 bg-white">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-md"
        >
          <div className="mb-12">
            <p className="text-accent-100 font-black text-xs uppercase tracking-[0.2em] mb-4">Akses Portal Pengadu</p>
            <h2 className="text-4xl font-black text-brand-100 mb-2 tracking-tighter uppercase">Selamat Datang</h2>
            <p className="text-brand-50 font-medium">Bantu kami menjaga jalanan kota tetap tertib.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-accent-10 border border-accent-20 text-accent-100 rounded-xl text-xs font-bold uppercase tracking-wide text-center"
              >
                {error}
              </motion.div>
            )}
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-brand-50 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-20 group-focus-within:text-accent-100 transition-colors">
                  <Mail size={18} strokeWidth={2.5} />
                </div>
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  className="w-full h-14 pl-12 pr-4 bg-brand-10 border border-brand-20 rounded-2xl focus:border-accent-100 focus:bg-white focus:ring-4 focus:ring-accent-100/5 outline-none transition-all text-brand-90 font-medium"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black text-brand-50 uppercase tracking-widest">Secure Password</label>
                <Link href="/forgot-password" className="text-[10px] font-black text-accent-100 uppercase tracking-widest hover:opacity-70 transition-opacity">Lupa Sandi?</Link>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-20 group-focus-within:text-accent-100 transition-colors">
                  <Lock size={18} strokeWidth={2.5} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  className="w-full h-14 pl-12 pr-12 bg-brand-10 border border-brand-20 rounded-2xl focus:border-accent-100 focus:bg-white focus:ring-4 focus:ring-accent-100/5 outline-none transition-all text-brand-90 font-medium"
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-brand-20 hover:text-accent-100 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01, translateY: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full h-14 bg-brand-100 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-brand-100/20 hover:bg-brand-90 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Masuk Sekarang'}
              {!loading && <ArrowRight size={18} strokeWidth={3} />}
            </motion.button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-brand-50 text-xs font-bold uppercase tracking-widest">
              Belum punya akun? <Link href="/register" className="text-accent-100 hover:underline">Buat Akun Baru</Link>
            </p>
          </div>

          <div className="mt-20 flex items-center justify-center gap-8 opacity-20 grayscale hover:grayscale-0 transition-all duration-700">
             <img src="https://api.iconify.design/logos:google-icon.svg" className="h-4" alt="Google" />
             <img src="https://api.iconify.design/logos:meta-icon.svg" className="h-4" alt="Meta" />
             <img src="https://api.iconify.design/logos:apple.svg" className="h-4" alt="Apple" />
          </div>
          
          <div className="mt-8 text-center text-[8px] text-brand-20 font-black uppercase tracking-[0.5em]">
            Secured by Vinix Seven Aurum Ops
          </div>
        </motion.div>
      </div>
    </div>
  );
}
