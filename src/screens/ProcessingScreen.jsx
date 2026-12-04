import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Leaf, WifiOff } from 'lucide-react';

export default function ProcessingScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="processing-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-1 flex-col items-center justify-center bg-gradient-to-b from-white via-emerald-50/60 to-[#FEF3C7]/40 px-6 text-center"
    >
      {/* Glowing Animated AI + Leaf Core */}
      <div className="relative flex h-44 w-44 items-center justify-center">
        {/* Outer rotating dashed ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-dashed border-[#059669]/45"
        />

        {/* Pulsing aura */}
        <motion.div
          animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute h-32 w-32 rounded-full bg-emerald-400/25 blur-md"
        />

        {/* Spinning Leaf / AI Badge */}
        <motion.div
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#059669] to-[#064E3B] text-white shadow-[0_16px_36px_rgba(5,150,105,0.35)]"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Leaf className="h-11 w-11 stroke-[2.2]" />
          </motion.div>

          <div className="absolute -right-2 -bottom-2 flex h-9 w-9 items-center justify-center rounded-xl border-2 border-white bg-[#FEF3C7] text-[#064E3B] shadow-md">
            <Cpu className="h-4 w-4" />
          </div>
        </motion.div>
      </div>

      {/* Main Status Text */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mt-8"
      >
        <h2 className="text-2xl font-bold text-[#064E3B]">
          AI আপনার ফোনেই কাজ করছে...
        </h2>
        <p className="mt-1 text-sm font-medium text-emerald-800/75">
          AI is working on your device...
        </p>
      </motion.div>

      {/* Offline Subtext Pill */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-white/90 px-4 py-2 shadow-sm"
      >
        <WifiOff className="h-4 w-4 text-[#059669]" />
        <div className="text-left leading-tight">
          <span className="text-xs font-bold text-[#064E3B]">
            ইন্টারনেটের প্রয়োজন নেই
          </span>
          <span className="ml-1.5 text-[11px] font-medium text-slate-500">
            • No internet needed
          </span>
        </div>
      </motion.div>

      {/* Smooth Progress Bar */}
      <div className="mt-8 h-2 w-52 overflow-hidden rounded-full bg-emerald-900/10">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.9, ease: 'easeInOut' }}
          className="h-full rounded-full bg-gradient-to-r from-[#059669] to-emerald-400"
        />
      </div>
    </motion.div>
  );
}
