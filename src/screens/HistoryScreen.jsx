import { motion } from 'framer-motion';
import {
  ChevronRight,
  Clock,
  Leaf,
  Sprout,
  Wheat,
} from 'lucide-react';

const HISTORY_ITEMS = [
  {
    id: 1,
    cropBn: 'ধান',
    diseaseBn: 'ধানের ব্লাস্ট রোগ',
    diseaseEn: 'Rice Blast Disease',
    dateBn: 'আজ, সকাল ১০:৩০',
    dateEn: 'Today, 10:30 AM',
    confidence: '92%',
    icon: Wheat,
    badgeBg: 'bg-emerald-100 text-[#059669]',
  },
  {
    id: 2,
    cropBn: 'আলু',
    diseaseBn: 'আলুর লেট ব্লাইট',
    diseaseEn: 'Potato Late Blight',
    dateBn: 'গতকাল, বিকাল ৪:১৫',
    dateEn: 'Yesterday, 4:15 PM',
    confidence: '88%',
    icon: Sprout,
    badgeBg: 'bg-amber-100 text-amber-800',
  },
  {
    id: 3,
    cropBn: 'টমেটো',
    diseaseBn: 'টমেটোর পাতা মোড়ানো রোগ',
    diseaseEn: 'Tomato Leaf Curl',
    dateBn: '২ দিন আগে',
    dateEn: '2 days ago',
    confidence: '95%',
    icon: Leaf,
    badgeBg: 'bg-emerald-100 text-[#059669]',
  },
  {
    id: 4,
    cropBn: 'গম',
    diseaseBn: 'গমের মরিচা রোগ',
    diseaseEn: 'Wheat Rust Disease',
    dateBn: '৫ দিন আগে',
    dateEn: '5 days ago',
    confidence: '86%',
    icon: Wheat,
    badgeBg: 'bg-amber-100 text-amber-800',
  },
];

export default function HistoryScreen({ onSelectScan }) {
  return (
    <motion.div
      key="history-screen"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ type: 'spring', stiffness: 280, damping: 26 }}
      className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-5 pt-4 pb-2"
    >
      {/* Header */}
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#064E3B]">
            পূর্ববর্তী স্ক্যানসমূহ
          </h2>
          <p className="text-xs font-medium text-slate-500">
            Previous Scans • Saved Offline
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-[#059669]">
          <Clock className="h-5 w-5" />
        </div>
      </header>

      {/* History Cards List */}
      <div className="space-y-3 pb-3">
        {HISTORY_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={onSelectScan}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: idx * 0.06,
                type: 'spring',
                stiffness: 280,
                damping: 24,
              }}
              whileHover={{ scale: 1.015, x: 2 }}
              whileTap={{ scale: 0.97 }}
              className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-emerald-900/10 bg-white p-3.5 text-left shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${item.badgeBg}`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold leading-snug text-[#064E3B]">
                      {item.diseaseBn}
                    </h3>
                  </div>
                  <p className="text-xs font-medium text-slate-500">
                    {item.diseaseEn}
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-[11px] font-medium text-slate-400">
                    <span>{item.dateBn}</span>
                    <span>•</span>
                    <span className="font-bold text-[#059669]">
                      {item.confidence}
                    </span>
                  </div>
                </div>
              </div>

              <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
