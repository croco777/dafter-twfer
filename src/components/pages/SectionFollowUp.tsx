import React, { useState } from 'react';
import { BookletState, SavingTransaction } from '../../types';
import { BadgeSVG } from '../SpecialSVGs';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface PageProps {
  state: BookletState;
  updateState: (state: BookletState) => void;
  onAddTransaction: (amount: number, note: string) => void;
  onRemoveTransaction: (note: string) => void;
  totalSaved: number;
}

export const SectionFollowUp: React.FC<PageProps & { pageIndex: number }> = ({
  pageIndex,
  state,
  updateState,
  onAddTransaction,
  onRemoveTransaction,
  totalSaved,
}) => {
  const [manualDate, setManualDate] = useState(new Date().toISOString().split('T')[0]);
  const [manualAmount, setManualAmount] = useState('');
  const [manualNote, setManualNote] = useState('');

  // Handle adding manual transaction
  const handleAddManual = () => {
    if (!manualAmount || !manualNote) return;
    const amountNum = Number(manualAmount);
    
    // Using standard hook to trigger transaction addition
    onAddTransaction(amountNum, manualNote);
    
    setManualAmount('');
    setManualNote('');
  };

  // Check if badges are unlocked dynamically
  const isBadgeUnlocked = (badgeId: string) => {
    const goal = state.personalData.financialGoal || 1000;
    const progressPerc = (totalSaved / goal) * 100;

    switch (badgeId) {
      case 'badge_1': // First step
        return state.savingLog.length > 0;
      case 'badge_2': // Weekly challenge
        return state.weekSavings7.every((w) => w.completed);
      case 'badge_3': // Coins challenge
        return state.coins.filter((c) => c.completed).length >= 5;
      case 'badge_4': // Smart Purchase
        return state.smartPurchaseAnswers.some((ans) => ans.answer.length > 3);
      case 'badge_5': // Safe 50%
        return progressPerc >= 50;
      case 'badge_6': // Trophy 100%
        return progressPerc >= 100;
      default:
        return false;
    }
  };

  switch (pageIndex) {
    case 32: // سجل التوفير
      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">دفتر المبيعات والادخار</h2>
            <p className="text-xs text-amber-700 font-bold">السجل المالي التاريخي الشامل لعمليات الإيداع والتوفير</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-1.5" />
          </div>

          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            {/* Table wrapper */}
            <div className="overflow-y-auto max-h-[160px] border border-amber-100 rounded-lg bg-white p-1">
              <table className="w-full text-[11px] border-collapse text-right">
                <thead>
                  <tr className="bg-amber-50 text-[#064e3b] border-b border-amber-200">
                    <th className="p-2 font-bold">التاريخ</th>
                    <th className="p-2 font-bold">الملاحظة</th>
                    <th className="p-2 font-bold text-center">المبلغ</th>
                    <th className="p-2 font-bold text-center">حذف</th>
                  </tr>
                </thead>
                <tbody>
                  {state.savingLog.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center text-gray-400 py-6 italic text-[10px]">
                        لا توجد عمليات توفير مسجلة حتى الآن. لون التحديات أو أضف يدوياً!
                      </td>
                    </tr>
                  ) : (
                    [...state.savingLog].reverse().map((tx) => (
                      <tr key={tx.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-2 text-gray-400 text-[10px]">{tx.date}</td>
                        <td className="p-2 text-gray-700 font-medium truncate max-w-[120px]">{tx.note}</td>
                        <td className="p-2 text-center font-extrabold text-[#047857]">{tx.amount} ج.م</td>
                        <td className="p-2 text-center">
                          <button onClick={() => onRemoveTransaction(tx.note)} className="text-red-400 hover:text-red-600 font-bold">
                            ✕
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Manual adding form */}
            <div className="bg-white p-2.5 rounded-xl border border-amber-100 space-y-2 mt-2">
              <p className="text-[10px] font-bold text-[#064e3b] text-right">إضافة إيداع يدوي طارئ:</p>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="date"
                  value={manualDate}
                  onChange={(e) => setManualDate(e.target.value)}
                  className="p-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] focus:outline-none"
                />
                <input
                  type="text"
                  value={manualNote}
                  onChange={(e) => setManualNote(e.target.value)}
                  placeholder="ملاحظة (مثال: وفرت من العيدية)"
                  className="p-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] focus:outline-none"
                />
                <input
                  type="number"
                  value={manualAmount}
                  onChange={(e) => setManualAmount(e.target.value)}
                  placeholder="المبلغ ج.م"
                  className="p-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] focus:outline-none font-bold text-[#047857]"
                />
              </div>
              <button
                onClick={handleAddManual}
                className="w-full bg-[#064e3b] hover:bg-[#045f43] text-white font-bold py-1 px-4 rounded text-xs transition-all"
              >
                + تسجيل عملية إيداع فورية
              </button>
            </div>
            
            {/* Balance banner */}
            <div className="bg-[#e6f4ea] text-[#137333] font-bold p-2 rounded-lg text-center text-xs mt-2 flex justify-between items-center px-4">
              <span>رصيد الادخار الإجمالي الحالي:</span>
              <span>{totalSaved} ج.م</span>
            </div>
          </div>
        </div>
      );

    case 33: // ملخص الشهر
      const chartData = state.monthlySummary.map((m) => ({
        month: m.month,
        'المبلغ': m.amount,
      }));

      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">ملخص الأشهر الاثني عشر</h2>
            <p className="text-xs text-amber-700 font-bold">توزيع مدخراتك السنوية لتحديد مواسم الازدهار المالي</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          {/* Recharts Saving Evolution Chart */}
          <div className="bg-white p-2 rounded-xl border border-amber-100 mb-3 shadow-inner" style={{ height: '115px', direction: 'ltr' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSaving" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#047857" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#047857" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" tick={{ fontSize: 8, fill: '#6b7280' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 8, fill: '#6b7280' }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #f3f4f6', fontSize: '10px', direction: 'rtl' }}
                  labelStyle={{ fontWeight: 'bold', color: '#064e3b' }}
                />
                <Area type="monotone" dataKey="المبلغ" stroke="#047857" strokeWidth={2} fillOpacity={1} fill="url(#colorSaving)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 space-y-2 max-h-[160px] my-1">
            {state.monthlySummary.map((m, i) => {
              const maxVal = Math.max(...state.monthlySummary.map((x) => x.amount)) || 100;
              const barWidth = Math.max(5, Math.round((m.amount / maxVal) * 100));

              return (
                <div key={m.month} className="bg-white p-2 rounded-lg border border-amber-50/50 flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-gray-500 w-12 text-right">{m.month}</span>
                  
                  {/* Dynamic CSS Bar chart */}
                  <div className="flex-1 bg-gray-100 h-4 rounded-full overflow-hidden flex items-center p-0.5">
                    <div
                      className="bg-gradient-to-r from-[#047857] to-[#10b981] h-full rounded-full transition-all duration-500"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>

                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      value={m.amount || ''}
                      onChange={(e) => {
                        const updated = { ...state };
                        updated.monthlySummary[i].amount = Number(e.target.value);
                        updateState(updated);
                      }}
                      className="w-16 p-0.5 bg-gray-50 border border-gray-200 rounded text-center text-xs font-extrabold text-[#064e3b]"
                      placeholder="0"
                    />
                    <span className="text-[9px] text-gray-400">ج.م</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 34: // أفضل شهر
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">أفضل شهر ادخرت فيه</h2>
            <p className="text-xs text-amber-700 font-bold">توثيق القمم المالية لدراسة دوافع النجاح وتكراره</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">اسم أفضل شهر مالي:</label>
                <input
                  type="text"
                  value={state.bestMonth.month}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.bestMonth.month = e.target.value;
                    updateState(updated);
                  }}
                  className="w-full p-2.5 bg-white border border-amber-200 rounded-lg text-xs font-bold text-blue-900 focus:outline-none"
                  placeholder="مثال: شهر رمضان المبارك"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">إجمالي المبلغ المدخر فيه:</label>
                <div className="relative">
                  <input
                    type="number"
                    value={state.bestMonth.amount || ''}
                    onChange={(e) => {
                      const updated = { ...state };
                      updated.bestMonth.amount = Number(e.target.value);
                      updateState(updated);
                    }}
                    className="w-full p-2.5 pl-10 bg-white border border-amber-200 rounded-lg text-xs font-bold text-emerald-700 focus:outline-none"
                    placeholder="0"
                  />
                  <span className="absolute left-3 top-2 text-xs font-bold text-gray-400">ج.م</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064e3b] mb-1">ما هو السر وراء تفوق هذا الشهر؟ وكيف حققت هذا الإنجاز؟</label>
              <textarea
                value={state.bestMonth.reason}
                onChange={(e) => {
                  const updated = { ...state };
                  updated.bestMonth.reason = e.target.value;
                  updateState(updated);
                }}
                className="w-full h-32 p-3 text-xs bg-white border border-amber-200 rounded-lg focus:outline-none text-blue-900 leading-6 font-serif"
                placeholder="اكتب الأسرار هنا... تقليص تناول الوجبات الجاهزة، الحصول على مكافأة عمل إضافية ووضعها كاملة في الخزنة، إلخ..."
                style={{
                  backgroundImage: 'linear-gradient(#f0ebe1 1px, transparent 1px)',
                  backgroundSize: '100% 24px',
                }}
              />
            </div>
          </div>
        </div>
      );

    case 35: // أكبر إنجاز
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">أكبر قفزة ادخارية</h2>
            <p className="text-xs text-amber-700 font-bold">توثيق اللحظة التي قفزت فيها بمدخراتك دفعة واحدة في الصندوق</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">أكبر مبلغ تم توفيره مرة واحدة:</label>
                <div className="relative">
                  <input
                    type="number"
                    value={state.biggestAchievement.amount || ''}
                    onChange={(e) => {
                      const updated = { ...state };
                      updated.biggestAchievement.amount = Number(e.target.value);
                      updateState(updated);
                    }}
                    className="w-full p-2.5 pl-10 bg-white border border-amber-200 rounded-lg text-xs font-bold text-amber-700 focus:outline-none"
                    placeholder="0"
                  />
                  <span className="absolute left-3 top-2 text-xs font-bold text-gray-400">ج.م</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">تاريخ هذه القفزة الذهبية:</label>
                <input
                  type="date"
                  value={state.biggestAchievement.date}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.biggestAchievement.date = e.target.value;
                    updateState(updated);
                  }}
                  className="w-full p-2.5 bg-white border border-amber-200 rounded-lg text-xs font-bold text-blue-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064e3b] mb-1">صف شعورك ومدى فخرك بنفسك عند إيداع هذا الكنز الثمين:</label>
              <textarea
                value={state.biggestAchievement.feeling}
                onChange={(e) => {
                  const updated = { ...state };
                  updated.biggestAchievement.feeling = e.target.value;
                  updateState(updated);
                }}
                className="w-full h-32 p-3 text-xs bg-white border border-amber-200 rounded-lg focus:outline-none text-blue-900 leading-6 font-serif"
                placeholder="شعرت بالحماس الشديد والفخر لأن هذا المبلغ ضمن لي تخطي حاجزاً كبيراً جداً نحو هدفي ومستقبلي..."
                style={{
                  backgroundImage: 'linear-gradient(#f0ebe1 1px, transparent 1px)',
                  backgroundSize: '100% 24px',
                }}
              />
            </div>
          </div>
        </div>
      );

    case 36: // أول إنجاز
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">شرارة البداية</h2>
            <p className="text-xs text-amber-700 font-bold">بذرة النجاح الأولى، أول مبلغ اقتطعته بكل حزم من ميزانيتك</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">قيمة أول مبلغ تم ادخاره:</label>
                <div className="relative">
                  <input
                    type="number"
                    value={state.firstAchievement.amount || ''}
                    onChange={(e) => {
                      const updated = { ...state };
                      updated.firstAchievement.amount = Number(e.target.value);
                      updateState(updated);
                    }}
                    className="w-full p-2.5 pl-10 bg-white border border-amber-200 rounded-lg text-xs font-bold text-amber-700 focus:outline-none"
                    placeholder="0"
                  />
                  <span className="absolute left-3 top-2 text-xs font-bold text-gray-400">ج.م</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">تاريخ إيداع الشرارة الأولى:</label>
                <input
                  type="date"
                  value={state.firstAchievement.date}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.firstAchievement.date = e.target.value;
                    updateState(updated);
                  }}
                  className="w-full p-2.5 bg-white border border-amber-200 rounded-lg text-xs font-bold text-blue-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064e3b] mb-1">اكتب كلمة شكر وتشجيع تود توجيهها لنفسك في تلك اللحظة:</label>
              <textarea
                value={state.firstAchievement.note}
                onChange={(e) => {
                  const updated = { ...state };
                  updated.firstAchievement.note = e.target.value;
                  updateState(updated);
                }}
                className="w-full h-32 p-3 text-xs bg-white border border-amber-200 rounded-lg focus:outline-none text-blue-900 leading-6 font-serif"
                placeholder="شكراً لأنك لم تتردد ولم تؤجل البدء لغد! البدء اليوم هو الضمان الوحيد للوصول الحقيقي..."
                style={{
                  backgroundImage: 'linear-gradient(#f0ebe1 1px, transparent 1px)',
                  backgroundSize: '100% 24px',
                }}
              />
            </div>
          </div>
        </div>
      );

    case 37: // إنجازاتي
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">خزانة أوسمتي وإنجازاتي</h2>
            <p className="text-xs text-amber-700 font-bold">افتح وحلّق بستة أوسمة ذهبية تذكارية تقديراً لرحلتك البطولية</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-2 gap-3 max-h-[300px]">
            {state.badges.map((b) => {
              const unlocked = isBadgeUnlocked(b.id);
              return (
                <div
                  key={b.id}
                  className={`p-3 rounded-xl border flex items-center gap-3 transition-all ${
                    unlocked
                      ? 'bg-white border-amber-300 shadow-sm'
                      : 'bg-gray-50 border-gray-100 opacity-60'
                  }`}
                >
                  <div className="shrink-0">
                    <BadgeSVG icon={b.icon} unlocked={unlocked} className="w-12 h-12" />
                  </div>
                  <div>
                    <h4 className={`text-xs font-extrabold ${unlocked ? 'text-[#064e3b]' : 'text-gray-400'}`}>
                      {b.title}
                    </h4>
                    <p className="text-[9px] text-gray-500 leading-tight mt-0.5">{b.description}</p>
                    <span className={`inline-block text-[8px] font-bold px-1.5 py-0.5 rounded-full mt-1 ${
                      unlocked ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {unlocked ? 'تم الفتح ✓' : 'قيد الانتظار'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    default:
      return <div>الصفحة غير متوفرة</div>;
  }
};
