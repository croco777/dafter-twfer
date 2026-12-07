import { useState, useEffect } from 'react';
import { BookletState, SavingTransaction } from './types';
import { getInitialState } from './data/defaultState';
import { PageRenderer } from './components/PageRenderer';
import { playPageFlipSound, playGoldRewardSound, playCoinDropSound } from './utils/audio';
import { 
  auth, 
  signInWithGoogle, 
  logOut, 
  saveBookletToCloud, 
  loadBookletFromCloud, 
  testConnection 
} from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

// Helper to list all 50 page titles and their groupings
const ALL_PAGES = [
  { index: 1, title: 'الغلاف الأمامي', group: 'الغلاف' },
  { index: 2, title: 'صفحة الترحيب', group: 'البداية' },
  { index: 3, title: 'كيف تستخدم الدفتر؟', group: 'البداية' },
  { index: 4, title: 'صفحة بياناتي', group: 'البداية' },
  { index: 5, title: 'صفحة حلمي', group: 'البداية' },
  { index: 6, title: 'هدفي المالي', group: 'تحديد الهدف' },
  { index: 7, title: 'صورة هدفي', group: 'تحديد الهدف' },
  { index: 8, title: 'خزنتي', group: 'تحديد الهدف' },
  { index: 9, title: 'مفتاح النجاح', group: 'تحديد الهدف' },
  { index: 10, title: 'عداد الهدف', group: 'تحديد الهدف' },
  { index: 11, title: 'تحدي 30 يومًا', group: 'تحديات التوفير' },
  { index: 12, title: 'تحدي الأسبوع', group: 'تحديات التوفير' },
  { index: 13, title: 'تحدي العملات', group: 'تحديات التوفير' },
  { index: 14, title: 'تحدي الخزنة', group: 'تحديات التوفير' },
  { index: 15, title: 'تحدي المفتاح', group: 'تحديات التوفير' },
  { index: 16, title: 'تحدي الهدف', group: 'تحديات التوفير' },
  { index: 17, title: 'تحدي الـ10 خطوات', group: 'تحديات التوفير' },
  { index: 18, title: 'تحدي الـ20 خطوة', group: 'تحديات التوفير' },
  { index: 19, title: 'تحدي الـ50 خطوة', group: 'تحديات التوفير' },
  { index: 20, title: 'اختر المبلغ', group: 'تحديات التوفير' },
  { index: 21, title: 'أين يذهب مالي؟', group: 'التحكم في المصروفات' },
  { index: 22, title: 'مصروفات بديلة وبدائل', group: 'التحكم في المصروفات' },
  { index: 23, title: 'أسبوع بدون مصروف زائد', group: 'التحكم في المصروفات' },
  { index: 24, title: 'تحدي الشراء الذكي', group: 'التحكم في المصروفات' },
  { index: 25, title: 'قائمة المشتريات المسبقة', group: 'التحكم في المصروفات' },
  { index: 26, title: 'وصلت إلى 10%', group: 'مراحل الإنجاز' },
  { index: 27, title: 'وصلت إلى 25%', group: 'مراحل الإنجاز' },
  { index: 28, title: 'وصلت إلى 50%', group: 'مراحل الإنجاز' },
  { index: 29, title: 'وصلت إلى 75%', group: 'مراحل الإنجاز' },
  { index: 30, title: 'وصلت إلى 90%', group: 'مراحل الإنجاز' },
  { index: 31, title: 'وصلت إلى 100%', group: 'مراحل الإنجاز' },
  { index: 32, title: 'سجل التوفير والإيداع', group: 'صفحات المتابعة' },
  { index: 33, title: 'ملخص الشهر', group: 'صفحات المتابعة' },
  { index: 34, title: 'أفضل شهر', group: 'صفحات المتابعة' },
  { index: 35, title: 'أكبر إنجاز', group: 'صفحات المتابعة' },
  { index: 36, title: 'أول إنجاز', group: 'صفحات المتابعة' },
  { index: 37, title: 'إنجازاتي وأوسمتي', group: 'صفحات المتابعة' },
  { index: 38, title: 'تحدي المبلغ المفاجئ', group: 'التحديات الممتعة' },
  { index: 39, title: 'مقاومة الشراء العشوائي', group: 'التحديات الممتعة' },
  { index: 40, title: 'تحدي تلوين العملات', group: 'التحديات الممتعة' },
  { index: 41, title: 'تحدي الخمس خانات', group: 'التحديات الممتعة' },
  { index: 42, title: 'تحدي السرعة Sprint', group: 'التحديات الممتعة' },
  { index: 43, title: 'مكافأتي الأولى 10%', group: 'المكافآت' },
  { index: 44, title: 'مكافأة منتصف الطريق 50%', group: 'المكافآت' },
  { index: 45, title: 'جائزة الإنجاز الأكبر 100%', group: 'المكافآت' },
  { index: 46, title: 'ماذا تعلمت من الرحلة؟', group: 'الصفحات النهائية' },
  { index: 47, title: 'كيف تغيرت عاداتي؟', group: 'الصفحات النهائية' },
  { index: 48, title: 'هدفي المالي القادم', group: 'الصفحات النهائية' },
  { index: 49, title: 'شهادة الإنجاز الملكية', group: 'الصفحات النهائية' },
  { index: 50, title: 'الصفحة الأخيرة', group: 'الصفحات النهائية' },
];

export default function App() {
  const [state, setState] = useState<BookletState>(() => {
    try {
      const saved = localStorage.getItem('saving_booklet_state_2026');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      // Fail silently
    }
    return getInitialState();
  });

  const [activePage, setActivePage] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false); // default closed on mobile for responsiveness

  // Authentication & cloud sync state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  // Listen to Auth State
  useEffect(() => {
    testConnection();
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        setIsSyncing(true);
        try {
          const cloudData = await loadBookletFromCloud(user.uid);
          if (cloudData) {
            setState(cloudData);
          } else {
            await saveBookletToCloud(user.uid, state);
          }
        } catch (error) {
          console.error("Cloud loading error:", error);
        } finally {
          setIsSyncing(false);
        }
      } else {
        try {
          const saved = localStorage.getItem('saving_booklet_state_2026');
          if (saved) {
            setState(JSON.parse(saved));
          }
        } catch (e) {
          // Fail silently
        }
      }
      setIsAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Sync state with LocalStorage and Firebase Cloud
  useEffect(() => {
    localStorage.setItem('saving_booklet_state_2026', JSON.stringify(state));
    
    if (currentUser && !isAuthLoading && !isSyncing) {
      saveBookletToCloud(currentUser.uid, state).catch((err) => {
        console.error("Background auto-save failed:", err);
      });
    }
  }, [state, currentUser, isAuthLoading, isSyncing]);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      playGold();
    } catch (err) {
      alert('فشل تسجيل الدخول باستخدام جوجل. الرجاء المحاولة مرة أخرى.');
    }
  };

  const handleSignOut = async () => {
    if (window.confirm('هل تريد تسجيل الخروج؟ سيتم إيقاف المزامنة السحابية المؤقتة.')) {
      try {
        await logOut();
        playFlip();
      } catch (err) {
        alert('فشل تسجيل الخروج.');
      }
    }
  };

  // Aggregate dynamic savings from ledger transactions
  const totalSaved = state.savingLog.reduce((acc, curr) => acc + curr.amount, 0);

  // Sound play wrappers with check
  const playFlip = () => soundEnabled && playPageFlipSound();
  const playGold = () => soundEnabled && playGoldRewardSound();
  const playDrop = () => soundEnabled && playCoinDropSound();

  // Page flipping controls
  const handleNextPage = () => {
    if (activePage < 50) {
      setActivePage((p) => p + 1);
      playFlip();
    }
  };

  const handlePrevPage = () => {
    if (activePage > 1) {
      setActivePage((p) => p - 1);
      playFlip();
    }
  };

  const handleJumpPage = (index: number) => {
    if (index >= 1 && index <= 50) {
      setActivePage(index);
      playFlip();
      setSidebarOpen(false); // close sidebar on mobile after choosing page
    }
  };

  const handleAddTransaction = (amount: number, note: string) => {
    const updated = { ...state };
    if (updated.savingLog.some((tx) => tx.note === note)) return;

    const newTx: SavingTransaction = {
      id: Math.random().toString(),
      date: new Date().toISOString().split('T')[0],
      amount,
      totalBefore: totalSaved,
      totalAfter: totalSaved + amount,
      note,
    };
    updated.savingLog = [...updated.savingLog, newTx];
    
    if (updated.savingLog.length === 1) {
      updated.firstAchievement.amount = amount;
      updated.firstAchievement.date = newTx.date;
      updated.firstAchievement.note = 'البداية المباركة لرحلة الحرية والتمكين المالي والادخار المنظم.';
    }

    const targetGoal = updated.personalData.financialGoal || 10000;
    const newProgress = ((totalSaved + amount) / targetGoal) * 100;
    
    if (newProgress >= 100 && updated.biggestAchievement.amount < amount) {
      updated.biggestAchievement.amount = amount;
      updated.biggestAchievement.date = newTx.date;
      updated.biggestAchievement.feeling = 'شعور مذهل بتحقيق كامل الهدف وبلوغ القمة!';
    }

    setState(updated);
  };

  const handleRemoveTransaction = (note: string) => {
    const updated = { ...state };
    updated.savingLog = updated.savingLog.filter((tx) => tx.note !== note);
    setState(updated);
  };

  const handleResetBooklet = () => {
    const confirm = window.confirm('هل أنت متأكد من رغبتك في إعادة تعيين دفتر التوفير بالكامل ومسح جميع البيانات والمدخرات المسجلة؟ لا يمكن التراجع عن هذا الإجراء.');
    if (confirm) {
      const reset = getInitialState();
      setState(reset);
      setActivePage(1);
      playFlip();
    }
  };

  const handleExportData = () => {
    try {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(state));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `دفتر_التوفير_احتياطي_${state.personalData.name || 'المدخر'}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } catch (e) {
      alert('حدث خطأ أثناء تصدير البيانات.');
    }
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], 'UTF-8');
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed && parsed.personalData) {
            setState(parsed);
            setActivePage(1);
            alert('تم استيراد نسخة الدفتر بنجاح وتمت المزامنة!');
            playGold();
          } else {
            alert('ملف غير صالح لدفتر التوفير.');
          }
        } catch (err) {
          alert('حدث خطأ أثناء قراءة الملف، تأكد من صحة الملف المستورد.');
        }
      };
    }
  };

  const filteredPages = ALL_PAGES.filter(
    (p) =>
      p.title.includes(searchQuery) ||
      p.group.includes(searchQuery) ||
      p.index.toString() === searchQuery
  );

  const goalAmount = state.personalData.financialGoal || 10000;
  const progressPercent = Math.min(100, Math.round((totalSaved / goalAmount) * 100));

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#132a1d] via-[#1b3b28] to-[#0c1a12] flex flex-col justify-between font-sans selection:bg-amber-200 selection:text-amber-950 overflow-x-hidden relative">
      
      {/* Luxurious top header bar */}
      <header className="bg-gradient-to-r from-[#064e3b] via-[#045f43] to-[#064e3b] text-white py-3 px-3 sm:px-6 shadow-xl flex justify-between items-center relative z-30 select-none border-b border-amber-500/30">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 border border-amber-500/30 flex items-center justify-center transition-all cursor-pointer text-base sm:text-lg shadow-sm hover:scale-105 active:scale-95"
            title="فهرس الصفحات"
          >
            {sidebarOpen ? '📖' : '📁'}
          </button>
          <div>
            <h1 className="font-display text-base sm:text-xl font-bold tracking-wide flex items-center gap-1.5 sm:gap-2 text-amber-300">
              <span className="truncate max-w-[140px] sm:max-w-none">دفتر التوفير الرقمي</span>
              <span className="text-[9px] sm:text-[10px] bg-amber-500 text-amber-950 font-mono font-extrabold px-2 py-0.5 rounded-full shadow-xs shrink-0">A5 الملكي</span>
            </h1>
            <p className="text-[9px] sm:text-[11px] text-emerald-200 font-medium hidden xs:block">افتح الخزنة وحقق حلمك بكل ثقة وأمان 🌟</p>
          </div>
        </div>

        {/* Global Toolbar Quick Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          <PWAInstallButton />

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center hover:bg-emerald-800 transition-all bg-emerald-900/90 border border-amber-500/20 cursor-pointer text-xs sm:text-sm shadow-xs"
            title={soundEnabled ? 'إيقاف الأصوات' : 'تشغيل الأصوات'}
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>

          <button
            onClick={handleExportData}
            className="hidden md:flex bg-emerald-900/90 hover:bg-emerald-800 border border-amber-500/30 text-xs px-3 py-2 rounded-xl font-bold items-center gap-1.5 transition-all text-amber-200 cursor-pointer shadow-xs"
            title="تصدير نسخة احتياطية"
          >
            📥 تصدير
          </button>

          <label className="hidden md:flex bg-emerald-900/90 hover:bg-emerald-800 border border-amber-500/30 text-xs px-3 py-2 rounded-xl font-bold items-center gap-1.5 transition-all text-amber-200 cursor-pointer text-center shadow-xs">
            📤 استيراد
            <input type="file" accept=".json" onChange={handleImportData} className="hidden" />
          </label>

          <button
            onClick={handleResetBooklet}
            className="bg-red-950/90 hover:bg-red-900 text-[11px] sm:text-xs text-red-200 border border-red-500/30 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl font-bold transition-all cursor-pointer shadow-xs"
            title="تصفير الدفتر"
          >
            🔄 إعادة تعيين
          </button>
        </div>
      </header>

      {/* Main app layout area */}
      <main className="flex-1 flex overflow-hidden relative">
        
        {/* Collapsible Sidebar representing index table - Responsive Drawer on Mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/60 z-35 backdrop-blur-xs lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside
          className={`fixed lg:relative inset-y-0 right-0 z-40 bg-[#fefcf7] border-l border-amber-300/40 shadow-2xl flex flex-col justify-between transition-all duration-300 ease-in-out w-72 sm:w-80 lg:w-72 ${
            sidebarOpen ? 'translate-x-0 opacity-100' : 'translate-x-full lg:translate-x-0 lg:w-0 lg:opacity-0 lg:pointer-events-none'
          }`}
        >
          {/* Index header */}
          <div className="p-4 border-b border-amber-200/60 flex flex-col gap-3 bg-[#fdfbf7]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#064e3b] font-display text-base">فهرس المحتويات (٥٠ صفحة)</span>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="w-6 h-6 rounded-md hover:bg-amber-100 flex items-center justify-center text-xs text-gray-500"
              >
                ✕
              </button>
            </div>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن صفحة أو تحدٍ مالي..."
                className="w-full text-xs p-2.5 pl-8 border border-amber-300/60 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 text-[#064e3b] font-medium placeholder-gray-400 shadow-xs"
              />
              <span className="absolute left-3 top-3 text-xs opacity-40">🔍</span>
            </div>
          </div>

          {/* Index Page Scroll Container */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1.5 bg-[#faf6ed]">
            {filteredPages.map((p) => {
              const active = activePage === p.index;
              let groupColorClass = 'bg-gray-100 text-gray-700';
              if (p.group === 'تحديات التوفير') groupColorClass = 'bg-emerald-100/80 text-emerald-900 border border-emerald-200';
              else if (p.group === 'التحكم في المصروفات') groupColorClass = 'bg-red-100/80 text-red-900 border border-red-200';
              else if (p.group === 'مراحل الإنجاز') groupColorClass = 'bg-amber-100/80 text-amber-900 border border-amber-200';
              else if (p.group === 'تحديد الهدف') groupColorClass = 'bg-teal-100/80 text-teal-900 border border-teal-200';
              else if (p.group === 'الصفحات النهائية') groupColorClass = 'bg-blue-100/80 text-blue-900 border border-blue-200';

              return (
                <button
                  key={p.index}
                  onClick={() => handleJumpPage(p.index)}
                  className={`w-full text-right p-2.5 rounded-xl text-xs flex justify-between items-center transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-l from-[#064e3b] to-[#045f43] text-white font-extrabold shadow-md translate-x-1 border border-amber-400'
                      : 'text-[#1e293b] hover:bg-amber-100/70 hover:text-[#064e3b]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-mono font-black ${
                      active ? 'bg-amber-400 text-amber-950 shadow-xs' : 'bg-amber-200/70 text-[#064e3b]'
                    }`}>
                      {p.index}
                    </span>
                    <span className="truncate max-w-[150px] font-bold">{p.title}</span>
                  </div>
                  {!active && (
                    <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md ${groupColorClass}`}>
                      {p.group}
                    </span>
                  )}
                </button>
              );
            })}
            {filteredPages.length === 0 && (
              <p className="text-center text-xs text-gray-400 p-4 italic">لا توجد صفحات مطابقة لبحثك.</p>
            )}
          </div>

          {/* Google Sign-in & Cloud Sync Status */}
          <div className="p-4 bg-[#fdfbf7] border-t border-amber-200/70 space-y-3 shadow-inner">
            <h4 className="text-xs font-bold text-[#064e3b] flex items-center justify-between">
              <span className="flex items-center gap-1.5">☁️ المزامنة السحابية الآمنة</span>
              {isSyncing && <span className="w-3 h-3 border-2 border-emerald-700 border-t-transparent rounded-full animate-spin" />}
            </h4>
            {isAuthLoading ? (
              <p className="text-[10px] text-gray-400 text-center py-1">جاري التحقق من الهوية...</p>
            ) : currentUser ? (
              <div className="space-y-2 bg-white p-2.5 rounded-xl border border-amber-200 shadow-xs">
                <div className="flex items-center gap-2.5">
                  {currentUser.photoURL ? (
                    <img src={currentUser.photoURL} alt="avatar" className="w-7 h-7 rounded-full border border-amber-500/50 shadow-xs" />
                  ) : (
                    <span className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-800">👤</span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold text-gray-900 truncate">{currentUser.displayName || 'مستخدم مسجل'}</p>
                    <p className="text-[9px] text-gray-500 truncate">{currentUser.email}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                  <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    متزامن سحابياً ✅
                  </span>
                  <button 
                    onClick={handleSignOut} 
                    className="text-[10px] text-red-600 hover:underline font-bold cursor-pointer"
                  >
                    خروج
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-[10px] text-gray-600 leading-relaxed text-center">سجل دخولك لحفظ وتزامن دفترك تلقائياً عبر الأجهزة.</p>
                <button
                  onClick={handleGoogleSignIn}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-white hover:bg-gray-50 border border-amber-300 rounded-xl shadow-xs transition-all text-xs font-bold text-gray-800 cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.47 15 0 12 0 7.35 0 3.37 2.67 1.46 6.57l3.79 2.94C6.18 6.78 8.87 5.04 12 5.04z" />
                    <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.73 2.89c2.18-2.01 3.7-4.99 3.7-8.62z" />
                    <path fill="#FBBC05" d="M5.25 14.53c-.25-.73-.39-1.52-.39-2.33s.14-1.6.39-2.33L1.46 6.57C.53 8.43 0 10.5 0 12.7c0 2.2.53 4.27 1.46 6.13l3.79-2.94z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.97-1.07 7.96-2.91l-3.73-2.89c-1.03.69-2.35 1.11-4.23 1.11-3.13 0-5.82-1.74-6.75-4.47l-3.79 2.94C3.37 21.33 7.35 24 12 24z" />
                  </svg>
                  تسجيل الدخول بجوجل
                </button>
              </div>
            )}
          </div>

          {/* Bottom quick stats indicator */}
          <div className="p-3 bg-[#f5eddc] border-t border-amber-200 text-center text-xs space-y-0.5">
            <p className="text-gray-500 text-[10px] font-bold">اسم المدخر:</p>
            <p className="font-extrabold text-[#064e3b] truncate max-w-[220px] text-xs">
              {state.personalData.name || 'غير محدد'}
            </p>
          </div>
        </aside>

        {/* Center Canvas area hosting the A5 layout page - Fully Responsive */}
        <div className="flex-1 p-2 sm:p-6 lg:p-8 flex items-center justify-center overflow-y-auto bg-gradient-to-br from-[#0b1f15] via-[#153523] to-[#08140e] relative">
          
          {/* Subtle leather texture grid overlay */}
          <div className="absolute inset-0 bg-repeat opacity-5 pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width%3D%2240%22 height%3D%2240%22 viewBox%3D%220 0 40 40%22 xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath d%3D%22M0 0h20v20H0V0zm20 20h20v20H20V20z%22 fill%3D%22%23fff%22 fill-opacity%3D%22.05%22 fill-rule%3D%22evenodd%22%3E%3C/path%3E%3C/svg%3E')" }} />

          {/* Notebook backing container */}
          <div className="relative w-full max-w-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] rounded-2xl border-2 sm:border-4 border-[#3a2c1a] bg-[#4e3621] p-1 sm:p-1.5 transition-all">
            
            {/* Real Gold Metal Corner guards */}
            <div className="absolute top-0 right-0 w-6 h-6 sm:w-8 sm:h-8 border-t-2 sm:border-t-4 border-r-2 sm:border-r-4 border-amber-400 rounded-tr-xl z-40 pointer-events-none opacity-95" />
            <div className="absolute top-0 left-0 w-6 h-6 sm:w-8 sm:h-8 border-t-2 sm:border-t-4 border-l-2 sm:border-l-4 border-amber-400 rounded-tl-xl z-40 pointer-events-none opacity-95" />
            <div className="absolute bottom-0 right-0 w-6 h-6 sm:w-8 sm:h-8 border-b-2 sm:border-b-4 border-r-2 sm:border-r-4 border-amber-400 rounded-br-xl z-40 pointer-events-none opacity-95" />
            <div className="absolute bottom-0 left-0 w-6 h-6 sm:w-8 sm:h-8 border-b-2 sm:border-b-4 border-l-2 sm:border-l-4 border-amber-400 rounded-bl-xl z-40 pointer-events-none opacity-95" />

            {/* Right Binder spiral rings design matching RTL Arabic opening (hidden on very small mobile) */}
            <div className="absolute right-[-9px] sm:right-[-11px] inset-y-8 sm:inset-y-10 z-30 hidden xs:flex flex-col justify-between pointer-events-none select-none py-2 h-[85%]">
              {Array.from({ length: 14 }).map((_, i) => (
                <div key={i} className="flex items-center justify-center -translate-x-px">
                  <div className="w-1 h-2.5 rounded-full bg-black/60 mr-[-2px] z-10" />
                  <div className="w-3.5 sm:w-4 h-5 sm:h-6 rounded-full border-2 border-l-0 border-amber-300 bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#b45309] shadow-md" />
                </div>
              ))}
            </div>

            {/* A5 Notebook Sheet Paper */}
            <div className="bg-[#fffefb] text-[#1e293b] rounded-xl min-h-[460px] sm:min-h-[500px] flex flex-col justify-between p-4 sm:p-6 pr-8 sm:pr-11 pl-4 sm:pl-7 border-r-2 border-amber-200/60 relative overflow-hidden shadow-inner">
              
              {/* Thin gold vertical margin line drawing on the right */}
              <div className="absolute right-6 sm:right-8 inset-y-0 w-0.5 bg-amber-500/20" />

              {/* Decorative Page Frame */}
              <div className="absolute inset-1 sm:inset-2 border sm:border-2 border-amber-500/10 pointer-events-none rounded-lg" />

              {/* Page header displaying context */}
              <div className="flex justify-between items-center text-[10px] sm:text-[11px] font-bold text-gray-500 border-b border-amber-200 pb-2 mb-3 sm:mb-4 select-none relative z-10">
                <span className="text-[#064e3b] font-extrabold flex items-center gap-1.5 truncate max-w-[180px] sm:max-w-none">
                  <span>📖</span>
                  <span>دفتر التوفير - {ALL_PAGES[activePage - 1].group}</span>
                </span>
                <span className="bg-amber-100 text-amber-900 px-2 sm:px-2.5 py-0.5 rounded-full font-mono font-black shadow-2xs shrink-0">
                  صفحة {activePage} / ٥٠
                </span>
              </div>

              {/* Main content body */}
              <div className="flex-1 relative z-10 overflow-y-auto overflow-x-hidden max-h-[65vh] sm:max-h-none">
                <PageRenderer
                  pageIndex={activePage}
                  state={state}
                  updateState={setState}
                  onAddTransaction={handleAddTransaction}
                  onRemoveTransaction={handleRemoveTransaction}
                  totalSaved={totalSaved}
                />
              </div>

              {/* Page Footer */}
              <div className="flex justify-between items-center text-[9px] sm:text-[10px] text-gray-400 border-t border-amber-200/80 pt-2 sm:pt-2.5 mt-3 sm:mt-4 select-none relative z-10 font-medium">
                <span className="font-serif italic text-amber-800 font-bold hidden xs:inline">"افتح الخزنة وحقق حلمك"</span>
                <span className="font-serif italic text-amber-800 font-bold xs:hidden">"افتح الخزنة"</span>
                <span className="font-mono font-bold text-emerald-900">طبعة خاصة © ٢٠٢٦</span>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Dynamic bottom status dashboard progress bar - Fully Responsive */}
      <footer className="bg-[#fdfbf7] border-t border-amber-300/60 py-3 px-3 sm:px-6 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-3 relative z-30 select-none">
        
        {/* Dynamic calculations gauges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs text-gray-700 font-bold">
          <div className="bg-emerald-50 px-2.5 sm:px-3 py-1 rounded-xl border border-emerald-200/60 flex items-center gap-1 shadow-2xs">
            <span className="text-gray-500 text-[11px]">الموفر:</span>
            <span className="text-emerald-800 font-black text-xs sm:text-sm tabular-nums">{totalSaved.toLocaleString('ar-EG')} ج.م</span>
          </div>

          <div className="bg-amber-50 px-2.5 sm:px-3 py-1 rounded-xl border border-amber-200/60 flex items-center gap-1 shadow-2xs">
            <span className="text-gray-500 text-[11px]">الهدف:</span>
            <span className="text-amber-900 font-black text-xs sm:text-sm tabular-nums">{goalAmount.toLocaleString('ar-EG')} ج.م</span>
          </div>

          <div className="bg-teal-50 px-2.5 sm:px-3 py-1 rounded-xl border border-teal-200/60 flex items-center gap-1 shadow-2xs">
            <span className="text-gray-500 text-[11px]">التقدم:</span>
            <span className="text-teal-900 font-black text-xs sm:text-sm tabular-nums bg-teal-200/60 px-2 py-0.5 rounded-md">{progressPercent}%</span>
          </div>
        </div>

        {/* Previous / Next flip buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={handlePrevPage}
            disabled={activePage === 1}
            className="bg-amber-100 hover:bg-amber-200 disabled:bg-gray-100 disabled:text-gray-300 text-[#064e3b] font-bold text-xs py-1.5 sm:py-2 px-3 sm:px-5 rounded-xl shadow-xs border border-amber-300 transition-all select-none cursor-pointer flex items-center gap-1 active:scale-95"
          >
            <span>السابق</span>
            <span>➡️</span>
          </button>
          
          <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-xl border border-amber-300 shadow-2xs">
            <span className="text-[11px] text-gray-500 font-bold hidden xs:inline">انتقال:</span>
            <input
              type="number"
              min="1"
              max="50"
              value={activePage}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val >= 1 && val <= 50) {
                  setActivePage(val);
                  playFlip();
                }
              }}
              className="w-10 sm:w-12 p-0.5 sm:p-1 text-center bg-gray-50 border border-amber-200 rounded-lg text-xs font-black text-[#064e3b] focus:outline-none tabular-nums"
            />
            <span className="text-[11px] text-gray-400">/ 50</span>
          </div>

          <button
            onClick={handleNextPage}
            disabled={activePage === 50}
            className="bg-[#064e3b] hover:bg-[#045f43] disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold text-xs py-1.5 sm:py-2 px-3 sm:px-5 rounded-xl shadow-md transition-all select-none cursor-pointer flex items-center gap-1 active:scale-95"
          >
            <span>⬅️</span>
            <span>التالي</span>
          </button>
        </div>

      </footer>
      
      <OfflineIndicator />
    </div>
  );
}
