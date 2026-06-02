import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, ShieldAlert, Sparkles, ArrowDown, GraduationCap, Calendar } from 'lucide-react';

interface HeroProps {
  bypassCountdown: boolean;
  setBypassCountdown: (val: boolean) => void;
}

export default function Hero({ bypassCountdown, setBypassCountdown }: HeroProps) {
  // Target Announcement Date: June 2, 2026, 10:00 AM WIB (UTC+7, which is 03:00 AM UTC)
  const targetDate = new Date('2026-06-02T10:00:00+07:00');

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference <= 0 || bypassCountdown) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
        isCompleted: false
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [bypassCountdown]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center items-center overflow-hidden bg-transparent"
    >
      {/* Decorative Animated Floating Particles and Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <motion.div
          animate={{
            y: [0, -25, 0],
            rotate: [0, 360, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-[10%] w-32 h-32 rounded-full bg-blue-100/30 dark:bg-blue-900/10 blur-xl"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [360, 0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-24 right-[12%] w-44 h-44 rounded-full bg-indigo-100/30 dark:bg-indigo-900/10 blur-2xl"
        />
        <motion.div
          animate={{
            x: [0, 20, -20, 0],
            y: [0, -15, 15, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 right-[15%] w-12 h-12 rounded-lg bg-yellow-100/20 dark:bg-yellow-900/5 border border-yellow-300/30 dark:border-yellow-500/10 rotate-12"
        />
        <motion.div
          animate={{
            x: [0, -15, 15, 0],
            y: [0, 15, -15, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/3 left-[15%] w-8 h-8 rounded-full bg-emerald-100/20 dark:bg-emerald-900/5 border border-emerald-300/30 dark:border-emerald-500/10"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center z-10 relative">
        {/* School Crest Logo (Premium Vector) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-6 relative inline-block cursor-grab active:cursor-grabbing"
          whileHover={{ scale: 1.05 }}
        >
          <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center bg-white dark:bg-slate-900 rounded-3xl p-4.5 shadow-lg border border-[#4F8EF7]/10 dark:border-slate-800 transition-all">
            {/* Ministry of Education logo */}
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/9/9c/Logo_of_Ministry_of_Education_and_Culture_of_Republic_of_Indonesia.svg" 
              className="w-full h-full object-contain" 
              alt="Logo Kemendikbud" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-1.5 bg-[#4F8EF7] text-white font-mono font-bold text-[10px] px-2 py-0.5 rounded-full shadow-sm tracking-wider">
              NPSN: 20504780
            </div>
          </div>
          {/* Sparkles Micro-effect */}
          <span className="absolute -top-1 -right-1 text-[#FCB151] animate-pulse">
            <Sparkles className="w-5 h-5" />
          </span>
        </motion.div>

        {/* School Name & Titles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-semibold tracking-[0.2em] text-[#4F8EF7] uppercase font-mono mt-2">
            Tahun Ajaran 2025/2026
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-800 dark:text-white leading-[1.12]">
            PENGUMUMAN <span className="text-[#4F8EF7]">KELULUSAN</span>
          </h1>

          <p className="text-lg sm:text-xl font-bold text-slate-700 dark:text-slate-350 max-w-xl mx-auto leading-relaxed mt-2">
            UPT SD Negeri Penambangan 1
            <span className="block text-sm font-medium text-slate-400 dark:text-slate-500 font-sans mt-0.5">
              Kecamatan Semanding, Kabupaten Tuban
            </span>
          </p>
        </motion.div>

        {/* Administrative Countdown Widget or Release State */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 max-w-2xl mx-auto"
        >
          {/* Glassmorphism Wrapper from Clean Minimalism */}
          <div className="relative p-6 sm:p-8 rounded-3xl bg-white/60 dark:bg-slate-900/60 border border-white/40 dark:border-slate-800/40 backdrop-blur-xl shadow-2xl shadow-blue-500/5 overflow-hidden group">
            {/* Soft decorative background glow inside card */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#4F8EF7]/5 to-[#A8D5BA]/5 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Header inside Countdown */}
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-[#4F8EF7] animate-pulse" />
                <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-400 dark:text-slate-500 font-sans">
                  {timeLeft.isCompleted ? 'HASIL KELULUSAN TELAH DIBUKA' : 'HITUNG MUNDUR PENGUMUMAN'}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {!timeLeft.isCompleted ? (
                  /* Standard Countdown timer columns */
                  <motion.div
                    key="countdown"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="grid grid-cols-4 gap-2 sm:gap-6 w-full max-w-md mb-6"
                  >
                    {[
                      { value: timeLeft.days, label: 'Hari' },
                      { value: timeLeft.hours, label: 'Jam' },
                      { value: timeLeft.minutes, label: 'Menit' },
                      { value: timeLeft.seconds, label: 'Detik' }
                    ].map((item, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ y: -3, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex flex-col items-center justify-center p-2.5 sm:p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800/80 shadow-sm min-w-0 w-full transition-shadow hover:shadow-md cursor-default select-none"
                      >
                        <span className="text-xl sm:text-4xl font-extrabold text-[#4F8EF7] font-mono leading-none">
                          {String(item.value).padStart(2, '0')}
                        </span>
                        <span className="text-[9px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mt-1.5 sm:mt-2 font-sans">
                          {item.label}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  /* Announcement opened state */
                  <motion.div
                    key="completed"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center space-y-4 py-4"
                  >
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50 shadow-md">
                      <GraduationCap className="w-9 h-9" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-white">
                        Waktu Pengumuman Telah Tiba!
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                        Silakan gulir ke bawah atau tekan tombol cek di bawah untuk mengisi nomor NISN.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
 
              <div className="flex flex-col items-center gap-2.5 w-full">
                <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-mono font-medium flex items-center gap-1.5 bg-gray-50 dark:bg-slate-900 px-3.5 py-2 rounded-full border border-gray-100 dark:border-slate-800">
                  <Calendar className="w-3.5 h-3.5 text-[#4F8EF7]" />
                  Rencana Rilis: 2 Juni 2026, 10:00 WIB
                </div>
                
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setBypassCountdown(!bypassCountdown)}
                  className="text-[8px] sm:text-[9px] font-mono tracking-widest text-slate-400/40 dark:text-slate-600/40 hover:text-[#4F8EF7] dark:hover:text-[#4F8EF7] bg-transparent border-none px-2 py-0.5 rounded transition-all cursor-pointer select-none flex items-center gap-1"
                  title="Klik untuk membuka/mengunci pengumuman secara manual (keperluan uji coba)"
                >
                  <span>{bypassCountdown ? '🔒 LOCK DEMO' : '🔓 BYPASS DEMO'}</span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll helper button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12"
        >
          <motion.button
            whileHover={{ y: 5 }}
            onClick={() => scrollToSection('cek-kelulusan')}
            className="inline-flex flex-col items-center gap-2 text-xs font-semibold text-slate-400 hover:text-[#4F8EF7] dark:text-slate-500 dark:hover:text-[#4F8EF7] transition-colors cursor-pointer group"
          >
            {timeLeft.isCompleted ? 'Cek Kelulusan Sekarang' : 'Lihat Detail Acara'}
            <div className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 group-hover:border-[#4F8EF7]/50 transition-all">
              <ArrowDown className="w-4 h-4 text-slate-400 group-hover:text-[#4F8EF7] dark:group-hover:text-[#4F8EF7] animate-bounce" />
            </div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
