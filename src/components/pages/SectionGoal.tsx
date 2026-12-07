import React from 'react';
import { BookletState } from '../../types';
import { SafeSVG, GoldKeySVG, TargetBullseyeSVG } from '../SpecialSVGs';

interface PageProps {
  state: BookletState;
  updateState: (state: BookletState) => void;
  onAddTransaction: (amount: number, note: string) => void;
  onRemoveTransaction: (note: string) => void;
  totalSaved: number;
}

export const SectionGoal: React.FC<PageProps & { pageIndex: number }> = ({
  pageIndex,
  state,
  updateState,
  totalSaved,
}) => {
  const goalAmount = state.personalData.financialGoal || 1000;
  const progressPercent = Math.min(100, Math.round((totalSaved / goalAmount) * 100));
  const remaining = Math.max(0, goalAmount - totalSaved);

  // Calculate days remaining
  const getDaysLeft = () => {
    try {
      const start = new Date(state.personalData.startDate);
      const end = new Date(state.personalData.endDate);
      const diffTime = end.getTime() - start.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return isNaN(diffDays) || diffDays <= 0 ? 90 : diffDays;
    } catch (e) {
      return 90;
    }
  };
  const daysLeft = getDaysLeft();
  const dailySaveRate = Math.ceil(goalAmount / daysLeft);

  switch (pageIndex) {
    case 6: // هدفي المالي
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-5">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">هدفي المالي</h2>
            <p className="text-xs text-amber-700 font-bold">حسابات الذكاء المالي للوصول الآمن</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Financial Goal Giant Display Card */}
              <div className="bg-gradient-to-br from-[#064e3b] to-[#045f43] text-white p-5 rounded-2xl shadow-md border border-amber-500/30 text-center relative overflow-hidden">
                <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 text-9xl text-[#059669]/20 font-bold select-none">
                  $
                </div>
                <p className="text-xs text-amber-300 font-bold tracking-widest mb-1">المبلغ المطلوب تحقيقه</p>
                <p className="text-4xl font-extrabold text-amber-400 font-display">
                  {goalAmount.toLocaleString('ar-EG')} <span className="text-xs text-white">ج.م</span>
                </p>
                <div className="w-full bg-white/10 h-[1px] my-3" />
                <p className="text-xs opacity-90">
                  تاريخ النهاية المحدد: <strong className="text-amber-300">{state.personalData.endDate}</strong> (متبقي {daysLeft} يوماً)
                </p>
              </div>

              {/* Analytical Saving Rates cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded-xl border border-amber-200/50 shadow-sm text-center">
                  <span className="text-lg">📅</span>
                  <p className="text-[10px] text-gray-400 font-bold mt-1">الادخار اليومي المطلوب</p>
                  <p className="text-sm font-extrabold text-[#064e3b]">{dailySaveRate} ج.م</p>
                </div>
                <div className="bg-white p-3 rounded-xl border border-amber-200/50 shadow-sm text-center">
                  <span className="text-lg">🗓️</span>
                  <p className="text-[10px] text-gray-400 font-bold mt-1">الادخار الأسبوعي المطلوب</p>
                  <p className="text-sm font-extrabold text-[#064e3b]">{dailySaveRate * 7} ج.م</p>
                </div>
              </div>
            </div>

            {/* Quick motivators */}
            <div className="bg-[#faf5e6] p-3 rounded-lg border border-amber-100/80 text-center">
              <p className="text-[11px] text-amber-900 leading-relaxed font-bold">
                💡 <span className="underline">تكتيك التوفير المقترح:</span> إذا نجحت في ادخار مبالغ إضافية في أيام المكافآت، ستصل لهدفك أسرع بـ <strong className="text-emerald-700">٣٠٪</strong> من الخطة الأصلية!
              </p>
            </div>
          </div>
        </div>
      );

    case 7: // صورة هدفي
      // Pre-designed presets representing popular goals
      const presets = [
        { id: 'house', emoji: '🏠', title: 'تأثيث/شراء منزل' },
        { id: 'car', emoji: '🚗', title: 'سيارة المستقبل' },
        { id: 'travel', emoji: '✈️', title: 'سفر وسياحة/عمرة' },
        { id: 'tech', emoji: '💻', title: 'أجهزة تقنية وحاسوب' },
        { id: 'edu', emoji: '🎓', title: 'التعليم والدورات' },
        { id: 'gold', emoji: '💍', title: 'ذهب ومناسبات' },
      ];

      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">صورة هدفي</h2>
            <p className="text-xs text-amber-700">تخيل هدفك البصري أمام عينيك يزيد فرص الالتزام بالادخار</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between">
            {/* Visual Box with uploaded photo or preset icon */}
            <div className="bg-white border-2 border-dashed border-amber-200 rounded-2xl p-4 flex flex-col items-center justify-center text-center relative h-48 shadow-inner overflow-hidden">
              {state.customGoals.photoUrl ? (
                <div className="w-full h-full flex flex-col items-center justify-center">
                  <span className="text-7xl mb-2">{state.customGoals.photoUrl}</span>
                  <p className="text-xs font-bold text-[#064e3b]">{state.customGoals.goalDescription || 'حلمي المالي المختار'}</p>
                </div>
              ) : (
                <div>
                  <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-3xl mx-auto mb-2 animate-pulse text-amber-600">
                    🖼️
                  </div>
                  <p className="text-xs font-bold text-[#064e3b] mb-1">ضع صورة حلمك هنا</p>
                  <p className="text-[10px] text-gray-400">اختر أحد التصنيفات الجاهزة أدناه كشعار بصري لهدفك</p>
                </div>
              )}
            </div>

            {/* Presets selecting grid */}
            <div>
              <p className="text-xs font-bold text-[#064e3b] mb-2 text-right">أيقونات معبرة سريعة:</p>
              <div className="grid grid-cols-3 gap-2">
                {presets.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => {
                      const updated = { ...state };
                      updated.customGoals.photoUrl = preset.emoji;
                      if (!updated.customGoals.goalDescription) {
                        updated.customGoals.goalDescription = preset.title;
                      }
                      updateState(updated);
                    }}
                    className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 hover:border-amber-500 hover:bg-amber-50/50 ${
                      state.customGoals.photoUrl === preset.emoji
                        ? 'border-amber-500 bg-amber-50 shadow-sm font-bold text-amber-900'
                        : 'border-amber-200/60 bg-white text-gray-500'
                    }`}
                  >
                    <span className="text-2xl">{preset.emoji}</span>
                    <span className="text-[10px] whitespace-nowrap">{preset.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 8: // خزنتي
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">خزنتي الرقمية</h2>
            <p className="text-xs text-amber-700">"سأملأ هذه الخزنة خطوة بخطوة بكل توفيق وإصرار"</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col items-center justify-between">
            <div className="my-2">
              <SafeSVG progress={progressPercent} totalSaved={totalSaved} target={goalAmount} />
            </div>

            <div className="w-full space-y-3">
              {/* Financial calculations */}
              <div className="bg-white p-3.5 rounded-xl border border-amber-200/50 shadow-sm grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold">المبلـغ المـدخر حـالياً</p>
                  <p className="text-sm font-extrabold text-[#047857]">{totalSaved} ج.م</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold">المتبـقي للوصـول الكامل</p>
                  <p className="text-sm font-extrabold text-amber-700">{remaining} ج.م</p>
                </div>
              </div>

              <div className="bg-[#064e3b] text-[#faf7f0] p-2.5 rounded-lg text-center text-[10px]">
                🔒 <strong>تحدي أمان الخزنة:</strong> تم تلوين وترقية مؤشر أمان الخزنة تلقائياً بناءً على إجمالي مدخراتك الفائتة.
              </div>
            </div>
          </div>
        </div>
      );

    case 9: // مفتاح النجاح
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">مفتاح النجاح</h2>
            <p className="text-xs text-amber-700">مراحل وخطوات كبرى لفتح خزنة أحلامك بنجاح</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col items-center justify-between">
            <div className="my-2">
              <GoldKeySVG progress={progressPercent} />
            </div>

            {/* Checkpoint boxes representing parts of the key */}
            <div className="w-full space-y-2">
              <p className="text-xs font-bold text-[#064e3b] text-right mb-1">مراحل اكتمال المفتاح الذهبي:</p>
              
              <div className="grid grid-cols-5 gap-1.5">
                {[10, 25, 50, 75, 100].map((perc, i) => {
                  const unlocked = progressPercent >= perc;
                  return (
                    <div 
                      key={perc}
                      className={`p-2 rounded-xl text-center border text-[11px] font-bold flex flex-col items-center justify-center transition-all ${
                        unlocked 
                          ? 'bg-amber-100 border-amber-500 text-amber-900 shadow-sm' 
                          : 'bg-white border-gray-100 text-gray-300'
                      }`}
                    >
                      <span className="text-base">{unlocked ? '✨' : '🔒'}</span>
                      <span className="mt-0.5">{perc}%</span>
                    </div>
                  );
                })}
              </div>

              <div className="bg-[#faf5e6] p-3 rounded-lg border border-amber-200/50 text-center mt-2">
                <p className="text-[10px] text-amber-900 leading-normal italic">
                  "يتطلب تصنيع هذا المفتاح الذهبي صبراً متواصلاً، فكل ريال تدخره يمثل جزءاً مجهرياً من أسنان المفتاح التي ستفتح بها خزنتك في الختام!"
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case 10: // عداد الهدف
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">لوحة الهدف الذكية</h2>
            <p className="text-xs text-amber-700">تتبع تركيزك المالي وإطلاق سهام التوفير في الصميم</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col items-center justify-between">
            <div className="my-2">
              <TargetBullseyeSVG progress={progressPercent} />
            </div>

            {/* Goal details */}
            <div className="w-full space-y-3">
              <div className="bg-white p-3.5 rounded-xl border border-amber-200/50 shadow-sm text-center">
                <div className="flex justify-between items-center text-xs font-bold text-[#064e3b] mb-1">
                  <span>مدى القرب من نقطة الصفر (الهدف)</span>
                  <span className="text-emerald-700 text-sm font-extrabold">{progressPercent}%</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-amber-500 h-full transition-all duration-1000"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <p className="text-[10px] text-gray-400 text-center italic">
                {progressPercent >= 100 
                  ? '🎯 يا للروعة! لقد ضربت سهمك في عمق Bullseye وحققت هدفك بنسبة 100%!' 
                  : progressPercent >= 50 
                    ? '👍 أداء رائع! لقد تجاوزت نصف المسافة وسهامك تتجه مباشرة إلى مركز الهدف!' 
                    : '🌱 بداية موفقة! ركز جهودك جلياً، ومع كل توفير تتقدم خطوة نحو المركز!'}
              </p>
            </div>
          </div>
        </div>
      );

    default:
      return <div>الصفحة غير متوفرة</div>;
  }
};
