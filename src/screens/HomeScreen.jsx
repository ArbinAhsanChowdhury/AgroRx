import { motion } from 'framer-motion';
import { Camera, Leaf, ShieldCheck, Volume2, WifiOff } from 'lucide-react';

export default function HomeScreen({ onScanClick }) {
  return (
    <motion.div
      key="home-screen"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ type: 'spring', stiffness: 280, damping: 26 }}
      className="flex flex-1 flex-col justify-between px-5 pt-4 pb-2"
    >
      {/* Header: Logo + Offline Mode Indicator */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <motion.div
            whileHover={{ rotate: -8, scale: 1.05 }}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#059669] to-[#064E3B] text-white shadow-md shadow-emerald-700/25"
          >
            <Leaf className="h-6 w-6 fill-white/15" />
          </motion.div>
          <div>
            <h1 className="text-xl font-bold leading-none tracking-tight text-[#064E3B]">
              AgroRx
            </h1>
            <p className="mt-0.5 text-[11px] font-medium text-emerald-700/85">
              অফলাইন ফসল ডাক্তার
            </p>
          </div>
        </div>

        {/* Glowing Offline Mode Badge */}
        <motion.div
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(5, 150, 105, 0.35)',
              '0 0 0 8px rgba(5, 150, 105, 0)',
            ],
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-3 py-1.5 text-[#064E3B] backdrop-blur-xs"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
          </span>
          <WifiOff className="h-3.5 w-3.5 text-[#059669]" />
          <div className="flex flex-col leading-none">
            <span className="text-[11px] font-bold">অফলাইন মোড</span>
            <span className="text-[9px] font-medium opacity-75">
              Offline Mode
            </span>
          </div>
        </motion.div>
      </header>

      {/* Welcome Banner */}
      <motion.section
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.08, type: 'spring', stiffness: 260, damping: 24 }}
        className="mt-5 rounded-2xl border border-amber-300/60 bg-gradient-to-br from-[#FEF3C7] via-[#FEF3C7]/80 to-white p-4 shadow-sm"
      >
        <p className="text-lg font-bold leading-snug text-[#064E3B]">
          আসসালামু আলাইকুম, কৃষক ভাই!
        </p>
        <p className="mt-1 text-sm font-medium text-[#064E3B]/85">
          আপনার ফসলের পাতার ছবি তুলে সাথে সাথে রোগ ও সমাধান জানুন।
        </p>
        <p className="mt-1 text-xs font-medium text-amber-900/65">
          Scan any crop leaf to detect disease &amp; get instant guidance.
        </p>
      </motion.section>

      {/* Center Massive Pulsing Circular Scan Leaf Button */}
      <div className="my-auto flex flex-col items-center justify-center py-5">
        <div className="relative flex items-center justify-center">
          {/* Outer pulsing rings */}
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.32, 1.32], opacity: [0.45, 0, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'easeOut',
            }}
            className="absolute h-48 w-48 rounded-full bg-[#059669]/25"
          />
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.2, 1.2], opacity: [0.55, 0, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'easeOut',
              delay: 0.55,
            }}
            className="absolute h-48 w-48 rounded-full bg-[#059669]/30"
          />

          {/* Main Circular CTA */}
          <motion.button
            type="button"
            onClick={onScanClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            className="group relative z-10 flex h-48 w-48 cursor-pointer flex-col items-center justify-center rounded-full border-4 border-white/80 bg-gradient-to-b from-[#059669] to-[#064E3B] text-white shadow-[0_20px_45px_rgba(5,150,105,0.40)]"
          >
            <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/18 backdrop-blur-xs transition-transform group-hover:scale-105">
              <Camera className="h-9 w-9 stroke-[2.2]" />
            </div>
            <span className="text-xl font-bold leading-tight tracking-wide">
              পাতা স্ক্যান করুন
            </span>
            <span className="mt-0.5 text-xs font-medium text-emerald-100/90">
              Scan Leaf
            </span>
          </motion.button>
        </div>
      </div>

      {/* Trust / Ease-of-Use Quick Badges */}
      <div className="mb-2 grid grid-cols-2 gap-2.5">
        <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-900/10 bg-white/90 p-3 shadow-xs">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#059669]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-bold text-[#064E3B]">১০০% অফলাইন</p>
            <p className="text-[10px] text-slate-500">No Internet Needed</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-900/10 bg-white/90 p-3 shadow-xs">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <Volume2 className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-bold text-[#064E3B]">বাংলা ভয়েস</p>
            <p className="text-[10px] text-slate-500">Voice Guidance</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
