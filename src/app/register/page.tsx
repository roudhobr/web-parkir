'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export default function Register() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Password tidak cocok!');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const isKeyLikelyInvalid = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim().length < 50;
      if (isKeyLikelyInvalid) {
        throw new Error('Supabase Anon Key tampaknya tidak valid (terlalu pendek).');
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.name,
          },
        },
      });

      if (signUpError) throw signUpError;
      
      if (data.user && data.session) {
        router.push('/');
      } else if (data.user) {
        setError('Pendaftaran berhasil! Silakan coba masuk dengan akun Anda.');
      }
    } catch (err: any) {
      console.error('Registration failed:', err);
      if (err.message === 'Failed to fetch') {
        setError('Gagal menghubungi server Supabase. Periksa URL Proyek Anda.');
      } else {
        setError(err.message || 'Pendaftaran gagal. Silakan coba lagi.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-10 flex flex-col md:flex-row font-sans selection:bg-accent-20 selection:text-accent-90">
      {/* Visual Side (Left) - Enhanced with subtle texture and better typography */}
      <div className="hidden md:flex flex-1 bg-brand-100 items-center justify-center p-16 text-white relative overflow-hidden">
        {/* Decorative Grid Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-accent-100 rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent-90 rounded-full blur-[120px] opacity-10"></div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center max-w-xl"
        >
          <div className="mb-12 flex justify-center">
            <motion.div 
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl shadow-accent-100/20"
            >
               <ShieldCheck size={56} className="text-accent-100" strokeWidth={2.5} />
            </motion.div>
          </div>
          <h1 className="text-6xl font-black mb-8 tracking-tighter leading-[0.95] uppercase">
            Mulai <br/> <span className="text-accent-100">Langkah</span> Baru
          </h1>
          <p className="text-xl text-brand-20/80 leading-relaxed font-medium mb-12">
            Gabung bersama ribuan pengadu lainnya untuk menciptakan kota yang tertata dan bebas parkir liar.
          </p>

          <div className="flex flex-col items-center gap-6 pt-8 border-t border-white/10">
             <div className="flex -space-x-3">
               {[1,2,3,4,5].map(i => (
                 <div key={i} className="w-12 h-12 rounded-full border-4 border-brand-100 bg-brand-80 flex items-center justify-center text-[10px] font-black uppercase tracking-widest overflow-hidden grayscale hover:grayscale-0 transition-all cursor-pointer">
                    <img src={`https://picsum.photos/seed/${i * 10}/100/100`} alt="Avatar" />
                 </div>
               ))}
               <div className="w-12 h-12 rounded-full border-4 border-brand-100 bg-accent-100 flex items-center justify-center text-[10px] font-black leading-none">
                 +1.2K
               </div>
             </div>
             <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.3em]">
               Citizens of Change
             </p>
          </div>
        </motion.div>
      </div>

      {/* Register Side (Right) - Clean, Minimalist surface */}
      <div className="flex-[1.2] flex items-center justify-center p-8 md:p-16 bg-white overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-md my-12"
        >
          <div className="mb-12">
            <p className="text-accent-100 font-black text-xs uppercase tracking-[0.2em] mb-4">Pendaftaran Pengadu</p>
            <h2 className="text-4xl font-black text-brand-100 mb-2 tracking-tighter uppercase">Buat Akun</h2>
            <p className="text-brand-50 font-medium">Lengkapi data untuk memulai kontribusi Anda.</p>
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
              <label className="text-[10px] font-black text-brand-50 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-20 group-focus-within:text-accent-100 transition-colors">
                  <User size={18} strokeWidth={2.5} />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Nama Lengkap Anda"
                  className="w-full h-14 pl-12 pr-4 bg-brand-10 border border-brand-20 rounded-2xl focus:border-accent-100 focus:bg-white focus:ring-4 focus:ring-accent-100/5 outline-none transition-all text-brand-90 font-medium"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-brand-50 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-20 group-focus-within:text-accent-100 transition-colors">
                  <Mail size={18} strokeWidth={2.5} />
                </div>
                <input
                  type="email"
                  required
                  placeholder="anda@email.com"
                  className="w-full h-14 pl-12 pr-4 bg-brand-10 border border-brand-20 rounded-2xl focus:border-accent-100 focus:bg-white focus:ring-4 focus:ring-accent-100/5 outline-none transition-all text-brand-90 font-medium"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-50 uppercase tracking-widest ml-1">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-20 group-focus-within:text-accent-100 transition-colors">
                    <Lock size={16} strokeWidth={2.5} />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••"
                    className="w-full h-14 pl-11 pr-11 bg-brand-10 border border-brand-20 rounded-2xl focus:border-accent-100 focus:bg-white focus:ring-4 focus:ring-accent-100/5 outline-none transition-all text-brand-90 font-medium text-sm"
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-brand-20 hover:text-accent-100"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-50 uppercase tracking-widest ml-1">Confirm</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-20 group-focus-within:text-accent-100 transition-colors">
                    <Lock size={16} strokeWidth={2.5} />
                  </div>
                  <input
                    type="password"
                    required
                    placeholder="••••••"
                    className="w-full h-14 pl-11 pr-4 bg-brand-10 border border-brand-20 rounded-2xl focus:border-accent-100 focus:bg-white focus:ring-4 focus:ring-accent-100/5 outline-none transition-all text-brand-90 font-medium text-sm"
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 px-1 pt-2">
              <div className="relative flex items-center">
                <input 
                  type="checkbox" 
                  required
                  className="peer h-6 w-6 cursor-pointer appearance-none rounded-lg border-2 border-brand-20 transition-all checked:bg-accent-100 checked:border-accent-100 focus:outline-none" 
                />
                <ShieldCheck size={14} className="pointer-events-none absolute left-1.5 top-1.5 text-white opacity-0 peer-checked:opacity-100" />
              </div>
              <label className="text-[10px] text-brand-50 font-bold leading-relaxed uppercase tracking-wider">
                Saya setuju dengan <Link href="/terms" className="text-accent-100 hover:underline">Syarat</Link> & <Link href="/terms" className="text-accent-100 hover:underline">Privasi</Link>.
              </label>
            </div>

            <motion.button
              whileHover={{ scale: 1.01, translateY: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full h-14 bg-brand-100 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-brand-100/20 hover:bg-brand-90 transition-all flex items-center justify-center gap-3 mt-4 disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Daftar Sekarang'}
              {!loading && <ArrowRight size={18} strokeWidth={3} />}
            </motion.button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-brand-50 text-xs font-bold uppercase tracking-widest">
              Sudah punya akun? <Link href="/login" className="text-accent-100 hover:underline font-black">Masuk Sekarang</Link>
            </p>
          </div>

          <div className="mt-16 pt-8 border-t border-brand-10 text-center opacity-30">
             <p className="text-[8px] text-brand-20 font-black uppercase tracking-[0.5em]">
               Vinix Seven Aurum Ops Network
             </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
