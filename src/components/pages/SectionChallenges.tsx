import React from 'react';
import { BookletState } from '../../types';
import { playCoinDropSound, playGoldRewardSound } from '../../utils/audio';

interface PageProps {
  state: BookletState;
  updateState: (state: BookletState) => void;
  onAddTransaction: (amount: number, note: string) => void;
  onRemoveTransaction: (note: string) => void;
  totalSaved: number;
}

export const SectionChallenges: React.FC<PageProps & { pageIndex: number }> = ({
  pageIndex,
  state,
  updateState,
  onAddTransaction,
  onRemoveTransaction,
}) => {
  // Utility to play sound and toggle state for various challenges
  const handleToggle = (
    challengeKey: 'daySavings30' | 'weekSavings7' | 'coins' | 'safeParts' | 'keySuccessParts' | 'targetRings' | 'tenSteps' | 'twentySteps' | 'fiftySteps' | 'chooseAmounts' | 'fiveSlots',
    itemId: number | string,
    amount: number,
    label: string,
    idField: string = 'id'
  ) => {
    const updated = { ...state };
    const arr = updated[challengeKey] as any[];
    const idx = arr.findIndex((item) => {
      if (idField === 'day' && challengeKey === 'daySavings30') {
        return item.day === itemId;
      }
      if (idField === 'day' && challengeKey === 'weekSavings7') {
        return item.day === itemId;
      }
      if (idField === 'step') {
        return item.step === itemId;
      }
      return item[idField] === itemId;
    });

    if (idx !== -1) {
      const isCompleted = !arr[idx].completed;
      arr[idx].completed = isCompleted;

      if (isCompleted) {
        if (amount > 0) {
          onAddTransaction(amount, label);
          playCoinDropSound();
        }
      } else {
        if (amount > 0) {
          onRemoveTransaction(label);
        }
      }
      updateState(updated);
    }
  };

  switch (pageIndex) {
    case 11: // تحدي 30 يومًا
      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">تحدي 30 يوماً</h2>
            <p className="text-xs text-amber-700 font-bold">ادخر مبلعاً صغيراً متزايداً كل يوم لمدة شهر كامل</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-1.5" />
          </div>

          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-5 gap-2 my-2 max-h-[290px]">
            {state.daySavings30.map((d) => (
              <button
                key={d.day}
                onClick={() => handleToggle('daySavings30', d.day, d.amount, `تحدي 30 يوماً - اليوم ${d.day}`, 'day')}
                className={`p-1.5 rounded-xl border flex flex-col items-center justify-center transition-all ${
                  d.completed
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-inner scale-95'
                    : 'bg-white border-amber-100 hover:border-amber-300 text-gray-700 hover:bg-amber-50/20'
                }`}
              >
                <span className={`text-[9px] font-bold ${d.completed ? 'text-emerald-100' : 'text-gray-400'}`}>يوم {d.day}</span>
                <span className="text-xs font-extrabold mt-0.5">{d.amount}</span>
                <span className="text-[8px] opacity-70">ج.م</span>
              </button>
            ))}
          </div>

          <div className="bg-[#faf5e6] p-2.5 rounded-lg text-center text-[10px] text-gray-500 mt-2">
            💡 <strong>نصيحة التحدي:</strong> إجمالي هذا التحدي يساوي <strong className="text-emerald-800 font-bold">4,650 ج.م</strong>. خطوة بخطوة وستفتخر بنهاية الشهر!
          </div>
        </div>
      );

    case 12: // تحدي الأسبوع
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">تحدي الأسبوع المكرر</h2>
            <p className="text-xs text-amber-700 font-bold">التزام يومي على مدار الأسبوع بقيم ادخارية ثابتة</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 space-y-2.5 my-2">
            {state.weekSavings7.map((w) => (
              <div
                key={w.day}
                onClick={() => handleToggle('weekSavings7', w.day, w.amount, `تحدي الأسبوع - يوم ${w.day}`, 'day')}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  w.completed
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-white border-amber-200/50 hover:bg-amber-50/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    w.completed ? 'bg-white/20 text-white' : 'bg-amber-100 text-[#064e3b]'
                  }`}>
                    {w.completed ? '✓' : '🗓️'}
                  </span>
                  <span className="font-bold text-xs">{w.day}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold">{w.amount} ج.م</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    w.completed ? 'bg-white/20 text-white' : 'bg-amber-50 text-amber-800'
                  }`}>
                    {w.completed ? 'تم التوفير' : 'قيد الانتظار'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 13: // تحدي العملات
      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">حصالة العملات المعدنية</h2>
            <p className="text-xs text-amber-700 font-bold">لون العملة الذهبية عند ادخار قيمتها في حصالتك الحقيقية</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-4 gap-3 my-2 max-h-[290px] justify-items-center">
            {state.coins.map((c) => (
              <button
                key={c.id}
                onClick={() => handleToggle('coins', c.id, c.value, `تحدي العملات - عملة رقم ${c.id}`)}
                className={`w-14 h-14 rounded-full border-2 flex flex-col items-center justify-center transition-all ${
                  c.completed
                    ? 'bg-gradient-to-br from-amber-300 via-amber-400 to-yellow-500 text-[#78350f] border-amber-600 shadow-md scale-95 animate-pulse'
                    : 'bg-white border-amber-200 text-gray-400 hover:border-amber-400 hover:bg-amber-50/10'
                }`}
              >
                <span className="text-[10px] font-bold leading-none">{c.value}</span>
                <span className="text-[8px] opacity-75">ج.م</span>
                <span className="text-xs mt-0.5">{c.completed ? '⭐' : '🪙'}</span>
              </button>
            ))}
          </div>
        </div>
      );

    case 14: // تحدي الخزنة
      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">تحدي أدراج الخزنة</h2>
            <p className="text-xs text-amber-700 font-bold">٢٠ خزنة صغيرة ممتلئة بالثروات والكنوز لتلوينها تدريجياً</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-4 gap-2.5 my-2 max-h-[290px]">
            {state.safeParts.map((sp) => (
              <button
                key={sp.id}
                onClick={() => handleToggle('safeParts', sp.id, sp.value, `تحدي الخزنة - رف رقم ${sp.id}`)}
                className={`p-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                  sp.completed
                    ? 'bg-[#064e3b] text-white border-[#022c22] shadow-inner scale-95'
                    : 'bg-white border-amber-200 hover:border-[#047857] text-gray-700 hover:bg-emerald-50/10'
                }`}
              >
                <span className="text-xs">🔒</span>
                <span className="text-[10px] font-extrabold mt-0.5">{sp.value} ج.م</span>
                <span className="text-[8px] opacity-75">{sp.completed ? 'مؤمن' : 'مفتوح'}</span>
              </button>
            ))}
          </div>
        </div>
      );

    case 15: // تحدي المفتاح
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">تحدي مسار المفتاح</h2>
            <p className="text-xs text-amber-700 font-bold">اجمع الأجزاء لتركيب مفتاح الحلم المالي الفاخر</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 space-y-2.5 my-2">
            {state.keySuccessParts.map((kp) => (
              <div
                key={kp.id}
                onClick={() => handleToggle('keySuccessParts', kp.id, kp.percentage * 50, `تحدي المفتاح - جزء ${kp.percentage}%`)}
                className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                  kp.completed
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 border-amber-500 shadow-sm font-bold'
                    : 'bg-white border-amber-200/50 hover:bg-amber-50/10 text-gray-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{kp.completed ? '🔑' : '⚙️'}</span>
                  <span className="text-xs font-bold">جزء المفتاح الـ {kp.percentage}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-extrabold">{kp.percentage * 50} ج.م</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                    kp.completed ? 'bg-amber-950 text-amber-400' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {kp.completed ? 'تم التركيب' : 'قيد الادخار'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 16: // تحدي الهدف
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">تحدي حلقات الهدف</h2>
            <p className="text-xs text-amber-700 font-bold">أطلق قذائف التوفير لضرب حلقات النجاح الأربعة</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 space-y-3 my-2">
            {state.targetRings.map((tr) => (
              <div
                key={tr.id}
                onClick={() => handleToggle('targetRings', tr.id, tr.percentage * 100, `تحدي حلقات الهدف - الحلقة ${tr.percentage}%`)}
                className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                  tr.completed
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white border-emerald-700'
                    : 'bg-white border-amber-200/50 hover:bg-amber-50/10 text-gray-600'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-base">{tr.completed ? '🎯' : '⭕'}</span>
                  <span className="text-xs font-bold">إصابة الحلقة {tr.percentage}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold">{tr.percentage * 100} ج.م</span>
                  <span className="text-[9px] opacity-75">{tr.completed ? 'إصابة مباشرة!' : 'صوب السهم'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 17: // تحدي الـ10 خطوات
      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">تحدي الـ 10 خطوات الكبرى</h2>
            <p className="text-xs text-amber-700 font-bold">خطوات عملاقة تقربك من تحقيق أهدافك الكبيرة</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-2 gap-2.5 my-2 max-h-[290px]">
            {state.tenSteps.map((ts) => (
              <button
                key={ts.step}
                onClick={() => handleToggle('tenSteps', ts.step, ts.amount, `تحدي 10 خطوات - خطوة ${ts.step}`, 'step')}
                className={`p-3 rounded-xl border flex flex-col items-center justify-between transition-all text-center ${
                  ts.completed
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-md scale-95'
                    : 'bg-white border-amber-200 hover:border-[#047857] text-gray-700 hover:bg-emerald-50/10'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    ts.completed ? 'bg-white/20 text-white' : 'bg-amber-100 text-[#064e3b]'
                  }`}>
                    {ts.step}
                  </span>
                  <span className="text-[10px] font-bold">الخطوة {ts.step}</span>
                </div>
                <span className="text-sm font-extrabold mt-1.5">{ts.amount} ج.م</span>
                <span className="text-[8px] opacity-75 mt-0.5">{ts.completed ? 'تمت بنجاح!' : 'بانتظار الادخار'}</span>
              </button>
            ))}
          </div>
        </div>
      );

    case 18: // تحدي الـ20 خطوة
      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-3">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">مسار الـ 20 خطوة المتدرجة</h2>
            <p className="text-xs text-amber-700 font-bold">تدرج في خطواتك لتأمين ثروتك بالكامل</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-1.5" />
          </div>

          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-4 gap-2 my-2 max-h-[290px]">
            {state.twentySteps.map((ts) => (
              <button
                key={ts.step}
                onClick={() => handleToggle('twentySteps', ts.step, ts.amount, `تحدي 20 خطوة - خطوة ${ts.step}`, 'step')}
                className={`p-2 rounded-xl border flex flex-col items-center justify-center transition-all text-center ${
                  ts.completed
                    ? 'bg-[#064e3b] text-white border-[#022c22] shadow-sm scale-95'
                    : 'bg-white border-amber-100 hover:border-amber-400 text-gray-700 hover:bg-amber-50/10'
                }`}
              >
                <span className="text-[9px] text-gray-400 font-bold">خطوة {ts.step}</span>
                <span className="text-xs font-extrabold mt-0.5">{ts.amount}</span>
                <span className="text-[8px] opacity-70">ج.م</span>
                <span className="text-xs mt-1">{ts.completed ? '✓' : '👣'}</span>
              </button>
            ))}
          </div>
        </div>
      );

    case 19: // تحدي الـ50 خطوة
      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-3">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">ماراثون الـ 50 محطة</h2>
            <p className="text-xs text-amber-700 font-bold">مسار طويل وشيق للادخار الثابت والمثمر</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-1.5" />
          </div>

          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-5 gap-1.5 my-1 max-h-[295px]">
            {state.fiftySteps.map((ts) => (
              <button
                key={ts.step}
                onClick={() => handleToggle('fiftySteps', ts.step, ts.amount, `تحدي 50 خطوة - محطة ${ts.step}`, 'step')}
                className={`p-1.5 rounded-lg border flex flex-col items-center justify-center transition-all ${
                  ts.completed
                    ? 'bg-emerald-600 text-white border-emerald-700 scale-90'
                    : 'bg-white border-amber-100 text-gray-600 text-[10px]'
                }`}
              >
                <span className="text-[8px] opacity-70">م {ts.step}</span>
                <span className="font-extrabold text-[10px]">{ts.amount}</span>
                <span className="text-[8px] opacity-60">{ts.completed ? 'تم' : 'ج'}</span>
              </button>
            ))}
          </div>
        </div>
      );

    case 20: // اختر المبلغ
      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">تحدي "اختر المبلغ بنفسك"</h2>
            <p className="text-xs text-amber-700 font-bold">اكتب المبالغ التي تلائم ميزانيتك، وعلم عليها عند ادخارها</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-3 gap-2.5 my-2 max-h-[290px]">
            {state.chooseAmounts.map((item, i) => (
              <div
                key={item.id}
                className={`p-2 rounded-xl border flex flex-col items-center justify-between gap-1.5 transition-all ${
                  item.completed
                    ? 'bg-amber-100 border-amber-500 text-amber-900 shadow-inner'
                    : 'bg-white border-amber-200/50'
                }`}
              >
                <div className="flex items-center justify-between w-full text-[10px] text-gray-400 font-bold px-1">
                  <span>خ خانة {item.id}</span>
                  <input
                    type="checkbox"
                    checked={item.completed}
                    disabled={item.amount <= 0}
                    onChange={() => handleToggle('chooseAmounts', item.id, item.amount, `تحدي اختر المبلغ - خانة ${item.id}`)}
                    className="cursor-pointer accent-emerald-600 w-3.5 h-3.5"
                  />
                </div>
                <div className="relative w-full">
                  <input
                    type="number"
                    value={item.amount || ''}
                    disabled={item.completed}
                    onChange={(e) => {
                      const updated = { ...state };
                      updated.chooseAmounts[i].amount = Number(e.target.value);
                      updateState(updated);
                    }}
                    placeholder="المبلغ"
                    className="w-full p-1 bg-gray-50 border border-gray-200 rounded text-center text-xs font-extrabold text-[#064e3b]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return <div>الصفحة غير متوفرة</div>;
  }
};
