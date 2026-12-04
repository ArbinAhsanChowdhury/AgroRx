import { motion } from 'framer-motion';
import { History, Home, Info } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', labelBn: 'হোম', labelEn: 'Home', icon: Home },
  { id: 'history', labelBn: 'ইতিহাস', labelEn: 'History', icon: History },
  { id: 'info', labelBn: 'তথ্য', labelEn: 'Info', icon: Info },
];

export default function BottomNav({ activeTab, onNavigate, onOpenInfo }) {
  return (
    <nav
      aria-label="Primary Navigation"
      className="relative z-30 mx-4 mb-4 rounded-2xl border border-emerald-900/10 bg-white/85 px-2 py-2 shadow-[0_8px_30px_rgba(6,78,59,0.10)] backdrop-blur-md"
    >
      <div className="grid grid-cols-3 gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          const handleClick = () => {
            if (item.id === 'info') {
              onOpenInfo();
            } else {
              onNavigate(item.id);
            }
          };

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={handleClick}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={`relative flex flex-col items-center justify-center rounded-xl py-2 transition-colors ${
                isActive
                  ? 'text-[#064E3B]'
                  : 'text-slate-500 hover:text-[#059669]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="bottomNavPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-emerald-500/12 border border-emerald-500/20"
                />
              )}
              <Icon
                className={`relative z-10 h-5 w-5 transition-transform ${
                  isActive ? 'stroke-[2.4] text-[#059669]' : 'stroke-[1.9]'
                }`}
              />
              <span className="relative z-10 mt-0.5 text-xs font-semibold leading-tight">
                {item.labelBn}
              </span>
              <span className="relative z-10 text-[10px] font-medium leading-none opacity-70">
                {item.labelEn}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
