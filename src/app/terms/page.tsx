'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft, ScrollText, CheckCircle2 } from 'lucide-react';

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/register" className="inline-flex items-center gap-2 text-black-40 hover:text-red-100 mb-8 transition-colors group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold uppercase tracking-widest">Kembali</span>
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-black-10"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6 mb-12 border-b border-black-10 pb-8">
            <div className="w-16 h-16 bg-red-100 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-red-100/20">
              <ScrollText size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-black-100 tracking-tight">Syarat & Ketentuan</h1>
              <p className="text-black-40 text-sm font-medium mt-1 uppercase tracking-widest">Update Terakhir: 27 April 2026</p>
            </div>
          </div>

          <div className="space-y-10">
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-10 flex items-center justify-center text-red-100 font-bold text-sm">01</div>
                <h3 className="text-xl font-bold">Penerimaan Ketentuan</h3>
              </div>
              <p className="text-black-60 leading-relaxed pl-11">
                Dengan mengakses atau menggunakan platform Sistem Pengaduan Parkir Liar, Anda setuju untuk terikat oleh Ketentuan Penggunaan ini dan mematuhi semua hukum dan peraturan yang berlaku di wilayah Republik Indonesia.
              </p>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-10 flex items-center justify-center text-red-100 font-bold text-sm">02</div>
                <h3 className="text-xl font-bold">Keakuratan Data Laporan</h3>
              </div>
              <p className="text-black-60 leading-relaxed pl-11">
                Pengguna bertanggung jawab penuh atas kebenaran informasi dan bukti foto yang dilaporkan. Laporan palsu atau manipulasi bukti dapat mengakibatkan penangguhan akun dan tindakan hukum sesuai UU ITE.
              </p>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-10 flex items-center justify-center text-red-100 font-bold text-sm">03</div>
                <h3 className="text-xl font-bold">Kebijakan Privasi & Data</h3>
              </div>
              <p className="text-black-60 leading-relaxed pl-11">
                Data pribadi Anda dienkripsi dan hanya digunakan untuk keperluan verifikasi laporan oleh petugas berwenang. PT Vinix Seven Aurum menjamin kerahasiaan identitas pelapor dalam sistem kami.
              </p>
              <div className="bg-red-10 p-5 rounded-2xl border border-red-20 flex gap-4 ml-11">
                <CheckCircle2 className="text-red-100 shrink-0" size={24} />
                <p className="text-xs text-red-100 font-medium leading-relaxed">
                  Data Anda dikelola sesuai Standar Manajemen Keamanan Informasi (ISO 27001) untuk memastikan perlindungan privasi yang maksimal.
                </p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-10 flex items-center justify-center text-red-100 font-bold text-sm">04</div>
                <h3 className="text-xl font-bold">Penghapusan Akun</h3>
              </div>
              <p className="text-black-60 leading-relaxed pl-11">
                Pengguna dapat mengajukan penghapusan akun kapan saja melalui menu pengaturan. Harap dicatat bahwa data laporan historis mungkin tetap tersimpan untuk keperluan audit pemerintah.
              </p>
            </section>
          </div>

          <div className="mt-16 pt-8 border-t border-black-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-black-40 text-xs">Copyright &copy; 2026 PT Vinix Seven Aurum. All rights reserved.</p>
            <Link href="/register" className="px-8 py-4 bg-red-100 text-white rounded-xl font-bold hover:bg-red-90 transition-all shadow-lg shadow-red-100/20">
              Saya Mengerti
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
