'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LogOut, 
  Plus, 
  MapPin, 
  Camera, 
  FileText, 
  Send, 
  History,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  ShieldAlert,
  User as UserIcon
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/navigation';

interface Report {
  id: string;
  created_at: string;
  location_name: string;
  description: string;
  user_id: string;
}

export default function Home() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const [reports, setReports] = useState<Report[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  // Form State
  const [locationName, setLocationName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      fetchReports();
    }
  }, [user]);

  const fetchReports = async () => {
    if (!user) return;
    try {
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setReports(data || []);
    } catch (err) {
      console.error('Error fetching reports:', err);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);
    setStatusMsg(null);

    try {
      const { error } = await supabase
        .from('reports')
        .insert([
          { 
            user_id: user.uid, 
            location_name: locationName, 
            description: description 
          }
        ]);

      if (error) throw error;

      setStatusMsg({ type: 'success', text: 'Laporan berhasil terkirim! Petugas akan segera meninjau.' });
      setLocationName('');
      setDescription('');
      setTimeout(() => setShowForm(false), 2000);
      fetchReports();
    } catch (err: any) {
      console.error('Error submitting report:', err);
      setStatusMsg({ type: 'error', text: err.message || 'Gagal mengirim laporan. Periksa koneksi atau database RLS.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-100"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-10 font-sans selection:bg-accent-20 selection:text-accent-90">
      {/* Dynamic Header */}
      <header className="bg-white/80 border-b border-brand-20 sticky top-0 z-50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-brand-100 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-100/20">
              <ShieldAlert className="text-white" size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tighter text-brand-100 uppercase leading-[0.9]">
                Parkir <span className="text-accent-100">Liar</span>
              </h1>
              <p className="text-[9px] uppercase font-bold tracking-[0.3em] text-brand-40">Seven Aurum Ops</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 md:gap-8">
            <div className="hidden md:flex flex-col items-end">
              <p className="text-[10px] text-brand-40 font-black uppercase tracking-widest mb-0.5">Civil Officer</p>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent-100 rounded-full animate-pulse"></span>
                <p className="text-xs font-black text-brand-100 uppercase">{user.displayName || 'Anon User'}</p>
              </div>
            </div>
            <div className="h-10 w-[1px] bg-brand-20 hidden md:block"></div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="w-10 h-10 flex items-center justify-center rounded-2xl bg-brand-10 border border-brand-20 text-brand-40 hover:text-accent-100 hover:border-accent-100 transition-all shadow-sm"
              title="Terminate Session"
            >
              <LogOut size={16} strokeWidth={3} />
            </motion.button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Command Center Title */}
        <section className="mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-accent-10 rounded-full mb-6"
              >
                <div className="w-2 h-2 bg-accent-100 rounded-full animate-ping"></div>
                <p className="text-[10px] font-black text-accent-100 uppercase tracking-widest">Live Surveillance Node</p>
              </motion.div>
              <h2 className="text-6xl font-black text-brand-100 tracking-tighter uppercase leading-[0.9] mb-6">
                Unit Pengadu <br/> <span className="text-brand-40/40">Terminal 07</span>
              </h2>
              <p className="text-brand-50 font-medium text-lg leading-relaxed border-l-4 border-accent-100 pl-6 py-2">
                Laporkan pelianggaran tata tertib jalan raya. Kontribusi Anda memvalidasi keamanan publik.
              </p>
            </div>
            <motion.button 
              whileHover={{ translateY: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowForm(!showForm)}
              className="h-16 px-10 bg-brand-100 text-white rounded-3xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-brand-100/30 hover:bg-brand-90 transition-all flex items-center justify-center gap-4 group shrink-0"
            >
              <div className={`p-1.5 rounded-lg bg-white/10 transition-transform duration-500 ${showForm ? 'rotate-45' : ''}`}>
                <Plus size={20} strokeWidth={3} />
              </div>
              {showForm ? 'Cancel Operation' : 'Initiate New Report'}
            </motion.button>
          </div>
        </section>

        {/* Messaging Interface */}
        <AnimatePresence>
          {statusMsg && (
            <motion.div
              initial={{ height: 0, opacity: 0, y: -20 }}
              animate={{ height: 'auto', opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -20 }}
              className={`mb-12 p-6 rounded-[2rem] border-2 flex items-center gap-4 overflow-hidden shadow-2xl ${
                statusMsg.type === 'success' 
                ? 'bg-white border-accent-100 text-accent-100 shadow-accent-100/10' 
                : 'bg-white border-brand-20 text-brand-100 shadow-brand-20/10'
              }`}
            >
              <div className={`p-3 rounded-2xl ${statusMsg.type === 'success' ? 'bg-accent-10' : 'bg-brand-10'}`}>
                {statusMsg.type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
              </div>
              <div>
                <p className="font-black text-xs uppercase tracking-widest mb-1">System Status</p>
                <p className="text-sm font-bold opacity-80">{statusMsg.text}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Submission Module */}
          <div className={`lg:col-span-4 space-y-8 ${showForm ? 'block' : 'hidden lg:block'}`}>
            <motion.div 
              layout
              className={`bg-white p-10 rounded-[3rem] border border-brand-20 shadow-2xl sticky top-28 ${!showForm && 'opacity-20 grayscale pointer-events-none'}`}
            >
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-brand-100">Report Metadata</h3>
                <FileText size={18} className="text-accent-100" strokeWidth={3} />
              </div>

              <form onSubmit={handleSubmitReport} className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-brand-40 uppercase tracking-widest ml-1">Precise Location</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-20 group-focus-within:text-accent-100 transition-all">
                      <MapPin size={18} strokeWidth={2.5} />
                    </div>
                    <input 
                      type="text"
                      required
                      value={locationName}
                      onChange={(e) => setLocationName(e.target.value)}
                      placeholder="Street, Landmark, or District" 
                      className="w-full h-14 pl-12 pr-4 bg-brand-10 border border-brand-20 rounded-2xl focus:border-accent-100 focus:bg-white focus:ring-4 focus:ring-accent-100/5 outline-none transition-all text-sm font-bold uppercase tracking-tight"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-brand-40 uppercase tracking-widest ml-1">Contextual Description</label>
                  <textarea 
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details on the violation..." 
                    rows={5}
                    className="w-full p-5 bg-brand-10 border border-brand-20 rounded-3xl focus:border-accent-100 focus:bg-white focus:ring-4 focus:ring-accent-100/5 outline-none transition-all text-sm font-medium resize-none leading-relaxed"
                  ></textarea>
                </div>

                <div className="p-5 bg-accent-10 rounded-2xl border border-accent-20/50 flex gap-4">
                  <div className="h-8 w-8 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                    <Camera size={16} className="text-accent-100" strokeWidth={2.5} />
                  </div>
                  <p className="text-[10px] text-accent-100 font-bold uppercase tracking-wide leading-relaxed">
                    Requirement: Capture visual evidence. Evidence validation protocol enabled.
                  </p>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting || !showForm}
                  className="w-full h-16 bg-brand-100 text-white rounded-3xl font-black text-xs uppercase tracking-[0.2em] hover:bg-brand-90 transition-all flex items-center justify-center gap-3 disabled:opacity-20 shadow-xl shadow-brand-100/10"
                >
                  {isSubmitting ? 'Transmitting...' : 'Commit Report'} 
                  {!isSubmitting && <Send size={16} strokeWidth={3} />}
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* Records & Intel */}
          <div className="lg:col-span-8 space-y-12">
            {/* Intel Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {[
                { label: 'Total Records', val: reports.length, icon: FileText, color: 'brand' },
                { label: 'In Review', val: reports.length > 0 ? 1 : 0, icon: ShieldAlert, color: 'accent' },
                { label: 'Ops Merit', val: 1540, icon: UserIcon, color: 'brand' }
              ].map((stat, i) => (
                <div key={i} className={`bg-white p-8 rounded-[2.5rem] border border-brand-20 shadow-sm relative overflow-hidden group`}>
                  <div className="relative z-10">
                    <p className="text-brand-40 text-[9px] font-black uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                    <p className={`text-4xl font-black leading-none ${stat.color === 'accent' ? 'text-accent-100' : 'text-brand-100'}`}>{stat.val}</p>
                  </div>
                  <stat.icon className={`absolute -right-4 -bottom-4 text-brand-10 opacity-50 group-hover:scale-110 transition-transform duration-500`} size={120} strokeWidth={1} />
                </div>
              ))}
            </div>

            {/* Evidence Feed */}
            <div className="bg-white rounded-[4rem] border border-brand-20 shadow-2xl overflow-hidden min-h-[600px] flex flex-col">
              <div className="p-10 border-b border-brand-10 flex items-center justify-between bg-brand-10/50 backdrop-blur-sm">
                <div>
                  <h3 className="font-black text-brand-100 uppercase tracking-widest flex items-center gap-3">
                    <History size={18} className="text-accent-100" strokeWidth={3} />
                    Operation Logs
                  </h3>
                  <p className="text-[10px] text-brand-40 font-bold uppercase tracking-widest mt-1">Registry of Submitted Evidence</p>
                </div>
                <button 
                  onClick={fetchReports}
                  className="h-10 px-5 rounded-xl border border-brand-20 text-[10px] font-black uppercase tracking-widest text-brand-100 hover:bg-white transition-all shadow-sm"
                >
                  Sync Database
                </button>
              </div>

              <div className="flex-1 overflow-y-auto">
                {reports.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-32 text-center gap-8">
                    <div className="w-24 h-24 bg-brand-10 rounded-[2.5rem] flex items-center justify-center text-brand-20 shadow-inner">
                      <FileText size={48} strokeWidth={1.5} />
                    </div>
                    <div className="max-w-xs">
                      <p className="text-lg font-black text-brand-100 uppercase tracking-tighter">Null Data Result</p>
                      <p className="text-xs text-brand-40 font-bold uppercase tracking-widest mt-2">Initiate your first operation to populate logs.</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 space-y-4">
                    {reports.map((report, idx) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        key={report.id} 
                        className="p-8 bg-brand-10/10 rounded-[3rem] border border-transparent hover:border-accent-100/20 hover:bg-white hover:shadow-2xl transition-all group cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-6">
                           <div className="flex gap-6 items-start">
                             <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-brand-20 border border-brand-10 shadow-sm shrink-0 group-hover:scale-110 group-hover:text-accent-100 transition-all duration-500">
                               <MapPin size={28} strokeWidth={2.5} />
                             </div>
                             <div>
                               <div className="flex items-center gap-3 mb-2">
                                  <h4 className="font-black text-brand-100 uppercase text-base tracking-tighter">{report.location_name}</h4>
                                  <span className="h-1.5 w-1.5 bg-accent-100 rounded-full"></span>
                                  <span className="text-[10px] font-black text-brand-40 uppercase tracking-widest">Awaiting Intel</span>
                               </div>
                               <div className="flex items-center gap-4 text-[9px] font-bold text-brand-40 uppercase tracking-[0.2em] mb-4">
                                  <span>{new Date(report.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
                                  <span className="w-1 h-1 bg-brand-20 rounded-full"></span>
                                  <span>{new Date(report.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                               </div>
                               <p className="text-sm text-brand-50 font-medium leading-relaxed max-w-xl group-hover:text-brand-100 transition-colors">
                                 {report.description}
                               </p>
                             </div>
                           </div>
                           <motion.div 
                             whileHover={{ x: 5 }}
                             className="w-12 h-12 rounded-2xl bg-brand-10 flex items-center justify-center text-brand-20 opacity-0 group-hover:opacity-100 transition-opacity"
                           >
                              <ChevronRight size={24} />
                           </motion.div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Control Footer */}
      <footer className="py-16 border-t border-brand-20 mt-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4 opacity-40 grayscale group hover:grayscale-0 hover:opacity-100 transition-all">
            <div className="w-8 h-8 bg-brand-100 rounded-lg flex items-center justify-center">
              <ShieldAlert size={16} className="text-white" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-100">Ops Command v1.0.7</p>
          </div>
          <p className="text-[10px] text-brand-30 font-black uppercase tracking-[0.4em]">
            Distributed by Vinix Seven Aurum Ops Network &copy; 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
