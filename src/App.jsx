import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BatteryFull, SignalZero, WifiOff } from 'lucide-react';
import BottomNav from './components/BottomNav';
import InfoSheet from './components/InfoSheet';
import HomeScreen from './screens/HomeScreen';
import CameraScreen from './screens/CameraScreen';
import ProcessingScreen from './screens/ProcessingScreen';
import ResultScreen from './screens/ResultScreen';
import HistoryScreen from './screens/HistoryScreen';

export default function App() {
  // State-based navigation: 'home' | 'camera' | 'processing' | 'result' | 'history'
  const [screen, setScreen] = useState('home');
  const [isInfoOpen, setIsInfoOpen] = useState(false);

  const showBottomNav = screen === 'home' || screen === 'history';
  const isDarkHeader = screen === 'camera';

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-[#064E3B] via-[#065f46] to-[#022c22] sm:p-6">
      {/* Subtle decorative background glow for desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden overflow-hidden sm:block"
      >
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#059669]/30 blur-3xl" />
        <div className="absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#FEF3C7]/15 blur-3xl" />
      </div>

      {/* Mobile Frame (Full-screen on mobile, centered phone emulator on desktop) */}
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-[#FEF3C7]/30 sm:h-[820px] sm:max-h-[92vh] sm:w-[390px] sm:rounded-[44px] sm:border-[8px] sm:border-slate-900 sm:shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
        {/* Simulated Phone Status Bar (Desktop Emulator Polish) */}
        <div
          className={`relative z-30 flex items-center justify-between px-6 pt-3 pb-1.5 text-[11px] font-semibold transition-colors ${
            isDarkHeader ? 'bg-[#042f24] text-white/90' : 'text-[#064E3B]/80'
          }`}
        >
          <span>৯:৪১</span>
          {/* Dynamic Island Notch on Desktop */}
          <div className="hidden h-5 w-24 rounded-full bg-slate-900 sm:block" />
          <div className="flex items-center gap-1.5">
            <SignalZero className="h-3.5 w-3.5 opacity-60" />
            <WifiOff className="h-3.5 w-3.5 text-[#059669]" />
            <BatteryFull className="h-4 w-4" />
          </div>
        </div>

        {/* Screen Content with Smooth Transitions */}
        <main className="relative flex flex-1 flex-col overflow-hidden">
          <AnimatePresence mode="wait">
            {screen === 'home' && (
              <HomeScreen
                key="home"
                onScanClick={() => setScreen('camera')}
              />
            )}

            {screen === 'camera' && (
              <CameraScreen
                key="camera"
                onCapture={() => setScreen('processing')}
                onBack={() => setScreen('home')}
              />
            )}

            {screen === 'processing' && (
              <ProcessingScreen
                key="processing"
                onComplete={() => setScreen('result')}
              />
            )}

            {screen === 'result' && (
              <ResultScreen
                key="result"
                onScanAgain={() => setScreen('camera')}
                onGoHome={() => setScreen('home')}
              />
            )}

            {screen === 'history' && (
              <HistoryScreen
                key="history"
                onSelectScan={() => setScreen('result')}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Bottom Navigation Bar */}
        {showBottomNav && (
          <BottomNav
            activeTab={screen}
            onNavigate={(tab) => setScreen(tab)}
            onOpenInfo={() => setIsInfoOpen(true)}
          />
        )}

        {/* Info Bottom Sheet */}
        <InfoSheet
          isOpen={isInfoOpen}
          onClose={() => setIsInfoOpen(false)}
        />
      </div>
    </div>
  );
}
