import React from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2.5 text-xs font-bold text-white shadow-xl border border-amber-500 animate-bounce">
      <span className="h-2.5 w-2.5 rounded-full bg-white animate-pulse" />
      <span>وضع العمل بدون إنترنت (تم تفعيل الحفظ المحلي المؤقت)</span>
    </div>
  );
};
