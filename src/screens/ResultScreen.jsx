import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  CheckCircle2,
  Home,
  Sparkles,
  Volume2,
} from 'lucide-react';

export default function ResultScreen({ onScanAgain, onGoHome }) {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleListen = () => {
    setIsPlayingAudio((prev) => !prev);
  };

  return (
    <motion.div
      key="result-screen"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ type: 'spring', stiffness: 270, damping: 25 }}
      className="no-scrollbar flex flex-1 flex-col justify-between overflow-y-auto px-5 pt-4 pb-5"
    >
      <div>
        {/* Top Success Checkmark + Leaf Thumbnail */}
        <div className="flex items-center justify-between rounded-2xl border border-emerald-900/10 bg-white p-3 shadow-sm">
          <div className="flex items-center gap-3">
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 16 }}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-[#059669]"
            >
              <CheckCircle2 className="h-7 w-7 stroke-[2.4]" />
            </motion.div>
            <div>
              <p className="text-sm font-bold text-[#064E3B]">
                রোগ শনাক্ত সম্পন্ন
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Diagnosis Complete • Offline AI
              </p>
            </div>
          </div>

          <img
            src="/diseased-leaf.jpg"
            alt="Scanned rice leaf"
            className="h-14 w-14 rounded-xl border border-emerald-900/10 object-cover shadow-xs"
          />
        </div>

        {/* Main Diagnosis Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 22 }}
          className="mt-4 rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-sm"
        >
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#059669]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>শনাক্তকৃত রোগ • Detected Disease</span>
          </div>

          <h2 className="mt-1.5 text-2xl font-bold leading-snug text-[#064E3B]">
            ধানের ব্লাস্ট রোগ
          </h2>
          <p className="text-sm font-medium text-slate-500">
            Rice Blast Disease
          </p>

          {/* Confidence Bar */}
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
              <span className="text-slate-600">
                নিশ্চিততা (Confidence)
              </span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[#059669]">
                92%
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '92%' }}
                transition={{ delay: 0.25, duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-[#059669] to-emerald-400"
              />
            </div>
          </div>
        </motion.div>

        {/* Action Card with Speaker Icon & Advisory Text */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 24 }}
          className="mt-4 rounded-2xl border border-amber-300/70 bg-[#FEF3C7] p-4 shadow-sm"
        >
          <motion.button
            type="button"
            onClick={handleListen}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className={`flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl px-4 py-3 text-white shadow-md transition-colors ${
              isPlayingAudio
                ? 'bg-[#064E3B]'
                : 'bg-[#059669] hover:bg-[#047857]'
            }`}
          >
            <Volume2
              className={`h-5 w-5 ${isPlayingAudio ? 'animate-pulse' : ''}`}
            />
            <div className="text-left leading-tight">
              <span className="block text-base font-bold">
                {isPlayingAudio ? 'শোনানো হচ্ছে...' : 'সমাধান শুনুন'}
              </span>
              <span className="block text-[11px] font-medium text-emerald-100">
                {isPlayingAudio ? 'Playing Audio Guide' : 'Listen to Solution'}
              </span>
            </div>
          </motion.button>

          <div className="mt-3.5 rounded-xl bg-white/80 p-3.5 backdrop-blur-xs">
            <p className="text-base font-bold leading-relaxed text-[#064E3B]">
              সমাধান: ট্রাইসাইক্লাজল গ্রুপের ছত্রাকনাশক স্প্রে করুন।
            </p>
            <p className="mt-1 text-xs font-medium text-amber-900/75">
              Advisory: Spray Tricyclazole group fungicide evenly on affected
              leaves.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <motion.button
          type="button"
          onClick={onScanAgain}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          className="flex cursor-pointer flex-col items-center justify-center rounded-2xl bg-[#059669] px-3 py-3.5 text-white shadow-md shadow-emerald-600/25"
        >
          <div className="flex items-center gap-1.5">
            <Camera className="h-4 w-4" />
            <span className="text-sm font-bold">আবার স্ক্যান করুন</span>
          </div>
          <span className="text-[10px] font-medium text-emerald-100">
            Scan Again
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={onGoHome}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-emerald-900/15 bg-white px-3 py-3.5 text-[#064E3B] shadow-xs hover:bg-emerald-50/50"
        >
          <div className="flex items-center gap-1.5">
            <Home className="h-4 w-4" />
            <span className="text-sm font-bold">হোমে ফিরুন</span>
          </div>
          <span className="text-[10px] font-medium text-slate-500">
            Back to Home
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}
