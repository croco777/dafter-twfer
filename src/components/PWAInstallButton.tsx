import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // If already running as an installed PWA, hide the button
  if (isInstalled) {
    return null;
  }

  // Chromium / Android / Desktop flow
  if (isInstallable) {
    return (
      <button
        onClick={install}
        className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 px-4 py-2 text-xs font-bold text-amber-950 shadow-md hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <svg className="w-4 h-4 text-amber-950" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
        </svg>
        تحميل تطبيق الهاتف 📱
      </button>
    );
  }

  // iOS Safari flow (beforeinstallprompt is not supported by WebKit)
  if (isIOS) {
    return (
      <>
        <button
          onClick={() => setShowIOSGuide(true)}
          className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-emerald-950/80 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-emerald-900/90 transition-all cursor-pointer"
        >
          <span>تثبيت على آيفون 📱</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
            <div className="w-full max-w-sm rounded-2xl border-2 border-amber-500/20 bg-[#faf8f5] p-6 shadow-2xl text-right">
              <h3 className="text-lg font-bold text-[#064e3b] font-display mb-2">التثبيت على آيفون / آيباد</h3>
              <p className="mt-2 text-xs text-gray-600 leading-relaxed space-y-2">
                1. اضغط على زر <strong>مشاركة (Share)</strong> <span className="inline-block px-1 bg-gray-200 rounded">📤</span> في شريط سفاري السفلي.<br />
                2. مرر لأسفل القائمة واضغط على <strong>إضافة إلى الشاشة الرئيسية (Add to Home Screen)</strong>.<br />
                3. اضغط على <strong>إضافة (Add)</strong> في الأعلى لتثبيت التطبيق بنجاح.
              </p>
              <button
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#064e3b] py-2.5 text-xs font-bold text-white hover:bg-[#045f43] transition-colors"
              >
                حسناً، فهمت
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
