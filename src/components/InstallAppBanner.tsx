import React, { useEffect, useState } from 'react';
import { Download, X, Smartphone, Check, Share } from 'lucide-react';

export const InstallAppBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showBanner, setShowBanner] = useState<boolean>(false);
  const [isIOS, setIsIOS] = useState<boolean>(false);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);

  useEffect(() => {
    // Check if already in standalone/PWA mode
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone;
    if (isStandalone) {
      setIsInstalled(true);
      return;
    }

    // Check iOS
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIosDevice);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // If iOS and not standalone, show prompt after 2 seconds
    if (isIosDevice && !isStandalone) {
      const timer = setTimeout(() => setShowBanner(true), 2500);
      return () => clearTimeout(timer);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      if (isIOS) {
        alert('To install BuildTech on your iPhone/iPad: Tap the Share button in Safari, then select "Add to Home Screen" 📲');
      }
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowBanner(false);
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  if (!showBanner || isInstalled) return null;

  return (
    <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white px-4 py-2.5 shadow-md flex items-center justify-between text-xs animate-fadeIn border-b border-orange-700/30">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
          <Smartphone className="w-4 h-4 text-white" />
        </div>
        <div className="truncate">
          <span className="font-bold block text-white truncate">Install BuildTech Web App</span>
          <span className="text-[10px] text-orange-100 hidden sm:inline">
            Access jobsite calculators & fast material ordering right from your home screen.
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={handleInstallClick}
          className="px-3 py-1 bg-white text-orange-700 hover:bg-orange-50 font-bold rounded-lg transition-all shadow-sm flex items-center gap-1.5 cursor-pointer text-xs"
        >
          {isIOS ? (
            <>
              <Share className="w-3.5 h-3.5" />
              <span>Add to Home Screen</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span>Install App</span>
            </>
          )}
        </button>

        <button
          onClick={() => setShowBanner(false)}
          className="p-1 hover:bg-white/20 rounded-full text-orange-200 hover:text-white transition-all cursor-pointer"
          aria-label="Dismiss install banner"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
