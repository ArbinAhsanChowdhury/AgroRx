import { motion } from 'framer-motion';
import { ArrowLeft, Camera, Focus, Sparkles } from 'lucide-react';

export default function CameraScreen({ onCapture, onBack }) {
  return (
    <motion.div
      key="camera-screen"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 280, damping: 26 }}
      className="relative flex flex-1 flex-col bg-[#042f24] text-white"
    >
      {/* Top Overlay Bar */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-4 pb-3">
        <motion.button
          type="button"
          onClick={onBack}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-md border border-white/15"
          aria-label="Back to Home"
        >
          <ArrowLeft className="h-5 w-5" />
        </motion.button>

        <div className="flex items-center gap-1.5 rounded-full bg-black/40 px-3.5 py-1.5 backdrop-blur-md border border-white/15">
          <Focus className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-xs font-semibold">পাতা ফ্রেমের ভেতর রাখুন</span>
        </div>

        <div className="w-10" />
      </div>

      {/* Viewfinder Area */}
      <div className="relative mx-4 flex-1 overflow-hidden rounded-3xl border-2 border-emerald-400/40 bg-emerald-950 shadow-2xl">
        {/* High-quality placeholder image of diseased rice leaf */}
        <img
          src="/diseased-leaf.jpg"
          alt="Diseased Rice Leaf Preview"
          className="h-full w-full object-cover"
        />

        {/* Subtle dark vignette for focus */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45" />

        {/* Corner Reticle Brackets */}
        <div className="pointer-events-none absolute inset-6">
          <span className="absolute top-0 left-0 h-8 w-8 rounded-tl-xl border-t-4 border-l-4 border-emerald-400" />
          <span className="absolute top-0 right-0 h-8 w-8 rounded-tr-xl border-t-4 border-r-4 border-emerald-400" />
          <span className="absolute bottom-0 left-0 h-8 w-8 rounded-bl-xl border-b-4 border-l-4 border-emerald-400" />
          <span className="absolute bottom-0 right-0 h-8 w-8 rounded-br-xl border-b-4 border-r-4 border-emerald-400" />
        </div>

        {/* Animated Scanning Line */}
        <motion.div
          aria-hidden="true"
          initial={{ top: '8%' }}
          animate={{ top: '88%' }}
          transition={{
            duration: 2.1,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute right-5 left-5 z-10 flex flex-col items-center"
        >
          <div className="h-0.5 w-full rounded-full bg-gradient-to-r from-transparent via-emerald-300 to-transparent shadow-[0_0_16px_4px_rgba(52,211,153,0.85)]" />
          <div className="h-6 w-full bg-gradient-to-b from-emerald-400/25 to-transparent" />
        </motion.div>

        {/* Bottom Viewfinder Helper Pill */}
        <div className="absolute right-0 bottom-4 left-0 flex justify-center">
          <div className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[11px] font-medium text-emerald-100 backdrop-blur-md border border-white/10">
            <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
            <span>Keep leaf steady • পাতা স্থির রাখুন</span>
          </div>
        </div>
      </div>

      {/* Bottom Shutter Area */}
      <div className="flex flex-col items-center justify-center px-6 pt-5 pb-7">
        <motion.button
          type="button"
          onClick={onCapture}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.93 }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          className="flex w-full max-w-xs cursor-pointer items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#059669] to-emerald-500 px-6 py-4 text-white shadow-[0_12px_30px_rgba(5,150,105,0.45)] border border-emerald-300/30"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#064E3B] shadow-inner">
            <Camera className="h-5 w-5 stroke-[2.4]" />
          </div>
          <div className="text-left">
            <p className="text-lg font-bold leading-tight">ছবি তুলুন</p>
            <p className="text-xs font-medium text-emerald-50/90">
              Capture Photo
            </p>
          </div>
        </motion.button>
      </div>
    </motion.div>
  );
}
