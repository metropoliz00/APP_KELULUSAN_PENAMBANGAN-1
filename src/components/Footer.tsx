import React from 'react';
import { GraduationCap, MapPin, Phone, MessageSquare, Compass, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-slate-50 to-[#ECEFF2]/50 dark:from-[#0f172a] dark:to-slate-950 text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-850/80 z-10 overflow-hidden">
      {/* Visual background details */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(circle_at_bottom,rgba(79,143,247,0.07),transparent)] dark:bg-[radial-gradient(circle_at_bottom,rgba(79,143,247,0.12),transparent)] opacity-100 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pb-10 border-b border-slate-200/80 dark:border-slate-800/80">
          {/* Logo brand and name column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/10 dark:shadow-none">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-bold text-sm tracking-tight text-slate-800 dark:text-white uppercase">
                  UPT SDN PENAMBANGAN 1
                </span>
                <span className="block font-medium text-[11px] text-blue-600 dark:text-blue-400 mt-0.5">
                  Kecamatan Semanding, Kabupaten Tuban
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans mt-2">
              Lembaga pendidikan dasar negeri berkomitmen untuk mendidik generasi muda berkarakter luhur, cerdas, berprestasi, ramah lingkungan, dan bertaqwa kepada Tuhan Yang Maha Esa.
            </p>
          </div>

          {/* Quick links & metadata */}
          <div className="space-y-3">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#4F8EF7] dark:text-slate-400 font-mono">
              KONTAK PENGADUAN / HELPLINE
            </span>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">Jl. Penambangan No. 34, Penambangan, Kec. Semanding, Tuban, 62319</span>
              </li>
            </ul>
          </div>

          {/* Location / credentials Map badge placeholder */}
          <div className="space-y-3">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#4F8EF7] dark:text-slate-400 font-mono">
              INFORMASI AKADEMIK
            </span>
            <div className="p-4 rounded-xl bg-white/60 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-sm flex items-start gap-3">
              <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 shrink-0">
                <Compass className="w-4 h-4" />
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                <span className="block font-semibold text-slate-800 dark:text-slate-200">NPSN: 20504780</span>
                <span className="block mt-0.5">Akreditasi: Baik</span>
                <span>Tahun Ajaran: 2025/2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower row metadata and signature */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-4">
            <span>© {currentYear} UPT SD Negeri Penambangan 1. All Rights Reserved.</span>
          </div>
          <div className="flex items-center gap-1.5 tracking-wider font-mono text-[10px] text-slate-400 dark:text-slate-500">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
            <span>MeYga</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
