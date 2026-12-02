import React, { useEffect, useState } from 'react';
import { Download, X, Smartphone, Share } from 'lucide-react';

export const InstallAppBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showBanner, setShowBanner] = useState<boolean>(false);
  const [isIOS, setIsIOS] = useState<boolean>(false);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const [iosTipVisible, setIosTipVisible] = useState<boolean>(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone;
    if (isStandalone) {
      setIsInstalled(true);
      return;
    }

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIosDevice);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Respect >= 10s dwell rule before showing promotional install banner
      setTimeout(() => setShowBanner(true), 10500);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    if (isIosDevice && !isStandalone) {
      const timer = setTimeout(() => setShowBanner(true), 10500);
      return () => clearTimeout(timer);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      if (isIOS) {
        setIosTipVisible(true);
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
    <div className="bg-stone-950 text-white px-4 py-2 text-xs border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Smartphone className="w-3.5 h-3.5 text-orange-400 stroke-[1.5] shrink-0" />
          <span className="font-medium truncate">
            {iosTipVisible
              ? 'Tap Share in Safari and select "Add to Home Screen" to install BuildTech.'
              : 'Install BuildTech Web App for offline jobsite calculators & rapid ordering.'}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!iosTipVisible && (
            <button
              type="button"
              onClick={handleInstallClick}
              className="px-3 py-1 bg-white text-stone-950 hover:bg-stone-200 font-semibold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer text-[11px] whitespace-nowrap"
            >
              {isIOS ? (
                <>
                  <Share className="w-3 h-3 stroke-[1.75]" />
                  <span>Add to Home Screen</span>
                </>
              ) : (
                <>
                  <Download className="w-3 h-3 stroke-[1.75]" />
                  <span>Install App</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowBanner(false)}
            className="p-1 hover:bg-white/10 rounded-full text-stone-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Dismiss install banner"
          >
            <X className="w-3.5 h-3.5 stroke-[1.75]" />
          </button>
        </div>
      </div>
    </div>
  );
};
