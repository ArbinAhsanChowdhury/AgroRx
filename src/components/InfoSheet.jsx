import { AnimatePresence, motion } from 'framer-motion';
import { Cpu, ShieldCheck, Volume2, WifiOff, X } from 'lucide-react';

const FEATURES = [
  {
    icon: WifiOff,
    titleBn: 'ইন্টারনেট ছাড়াই চলে',
    titleEn: '100% Offline-First',
    descBn: 'গ্রামে বা মাঠে নেটওয়ার্ক না থাকলেও নির্ভুলভাবে রোগ নির্ণয় করা যায়।',
  },
  {
    icon: Cpu,
    titleBn: 'ফোনের ভেতরেই AI',
    titleEn: 'On-Device Intelligence',
    descBn: 'কোনো ছবি সার্ভারে পাঠানো হয় না; আপনার ফোনেই দ্রুত বিশ্লেষণ হয়।',
  },
  {
    icon: Volume2,
    titleBn: 'সহজ বাংলা ভয়েস গাইড',
    titleEn: 'Bangla Audio Guidance',
    descBn: 'পড়তে অসুবিধা হলেও "সমাধান শুনুন" বাটনে চাপ দিয়ে নির্দেশনা শোনা যায়।',
  },
  {
    icon: ShieldCheck,
    titleBn: 'কৃষিবিদের যাচাইকৃত পরামর্শ',
    titleEn: 'Verified Advisory',
    descBn: 'বাংলাদেশের ফসলের উপযোগী নিরাপদ ও কার্যকর সমাধান।',
  },
];

export default function InfoSheet({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-50 flex items-end justify-center bg-[#064E3B]/45 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-3xl bg-white p-5 pb-7 shadow-2xl"
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-200" />

            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#064E3B]">
                  AgroRx সম্পর্কে
                </h2>
                <p className="text-xs font-medium text-slate-500">
                  About AgroRx • Offline Crop Doctor
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            <div className="space-y-3">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.titleEn}
                    className="flex items-start gap-3 rounded-2xl border border-emerald-900/10 bg-emerald-50/50 p-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#059669] text-white shadow-xs">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <h3 className="text-sm font-bold text-[#064E3B]">
                          {feat.titleBn}
                        </h3>
                        <span className="text-[11px] font-medium text-emerald-700/80">
                          • {feat.titleEn}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {feat.descBn}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              onClick={onClose}
              className="mt-5 w-full rounded-2xl bg-[#059669] py-3 text-sm font-bold text-white shadow-md shadow-emerald-600/20"
            >
              বুঝেছি • Got it
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
