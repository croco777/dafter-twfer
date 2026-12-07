import React, { useState } from 'react';
import { BookletState } from '../../types';
import { playGoldRewardSound, playCoinDropSound } from '../../utils/audio';

interface PageProps {
  state: BookletState;
  updateState: (state: BookletState) => void;
  onAddTransaction: (amount: number, note: string) => void;
  onRemoveTransaction: (note: string) => void;
  totalSaved: number;
}

export const SectionFun: React.FC<PageProps & { pageIndex: number }> = ({
  pageIndex,
  state,
  updateState,
  onAddTransaction,
  onRemoveTransaction,
}) => {
  // Wheel of Fortune State
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winAmount, setWinAmount] = useState<number | null>(null);

  const wheelSlices = [
    { amount: 10, label: '١٠ ج.م', color: '#064e3b' },
    { amount: 20, label: '٢٠ ج.م', color: '#d97706' },
    { amount: 50, label: '٥٠ ج.م', color: '#047857' },
    { amount: 100, label: '١٠٠ ج.م', color: '#f59e0b' },
    { amount: 150, label: '١٥٠ ج.م', color: '#115e59' },
    { amount: 200, label: '٢٠٠ ج.م', color: '#b45309' },
  ];

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setWinAmount(null);

    // Spin 4 to 8 full rotations + a random slice segment (6 slices = 60 degrees each)
    const randomSliceIdx = Math.floor(Math.random() * wheelSlices.length);
    const extraDegrees = randomSliceIdx * 60 + 30; // center of slice
    const newRotation = rotation + (360 * 6) + extraDegrees - (rotation % 360);

    setRotation(newRotation);

    setTimeout(() => {
      setSpinning(false);
      const landedSlice = wheelSlices[(wheelSlices.length - randomSliceIdx) % wheelSlices.length];
      setWinAmount(landedSlice.amount);
      playGoldRewardSound();
    }, 3000); // match transition duration
  };

  const handleClaimWheelWin = () => {
    if (winAmount === null) return;
    onAddTransaction(winAmount, `عجلة الحظ المفاجئة - ربح ${winAmount} ج.م`);
    setWinAmount(null);
  };

  const handleToggleCurrency = (id: number, value: number) => {
    // We can piggyback currency coloring on the existing coin challenge array or add custom currency list.
    // For extreme simplicity and code speed, let's toggle coins elements starting at index 10 or similar,
    // or keep a custom mapped list. Let's toggle coin items 13-24 representing banknote items!
    const targetCoinId = id + 12; // banknotes IDs range 13 to 24 in coins list
    const updated = { ...state };
    const coinIdx = updated.coins.findIndex((c) => c.id === targetCoinId);
    if (coinIdx !== -1) {
      const isCompleted = !updated.coins[coinIdx].completed;
      updated.coins[coinIdx].completed = isCompleted;
      
      const label = `تحدي تلوين العملة الورقية - فئة ${value} ج.م (بطاقة رقم ${id})`;
      if (isCompleted) {
        onAddTransaction(value, label);
        playCoinDropSound();
      } else {
        onRemoveTransaction(label);
      }
      updateState(updated);
    }
  };

  const isCurrencyCompleted = (id: number) => {
    const targetCoinId = id + 12;
    return state.coins.find((c) => c.id === targetCoinId)?.completed || false;
  };

  const handleToggleNoSpendDay = (dayIndex: number) => {
    const updated = { ...state };
    const isCompleted = !updated.noExtraSpendWeek[dayIndex];
    updated.noExtraSpendWeek[dayIndex] = isCompleted;
    updateState(updated);
    if (isCompleted) {
      playCoinDropSound();
    }
  };

  const handleToggleSlot = (idx: number, amount: number) => {
    if (amount <= 0) return;
    const updated = { ...state };
    const item = updated.fiveSlots[idx];
    const isCompleted = !item.completed;
    updated.fiveSlots[idx].completed = isCompleted;
    
    const label = `تحدي الخمس خانات - خانة ${item.id} بقيمة ${amount} ج.م`;
    if (isCompleted) {
      onAddTransaction(amount, label);
      playCoinDropSound();
    } else {
      onRemoveTransaction(label);
    }
    updateState(updated);
  };

  return (
    <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
      {pageIndex === 38 && (
        <div className="flex flex-col items-center justify-between h-full">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">عجلة المبالغ المفاجئة</h2>
            <p className="text-xs text-amber-700 font-bold">دور العجلة، وادخر المبلغ العشوائي لتنشيط مهارات الادخار!</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          {/* Interactive CSS Wheel of Fortune */}
          <div className="relative my-4 flex items-center justify-center w-52 h-52">
            {/* The Pointer */}
            <div className="absolute top-0 z-20 text-3xl text-red-500 drop-shadow -translate-y-2">
              ▼
            </div>
            
            {/* SVG Wheel */}
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full drop-shadow-md select-none transition-transform duration-[3000ms] ease-out"
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              <circle cx="100" cy="100" r="95" fill="#faf7f0" stroke="#b45309" strokeWidth="4" />
              
              {/* Segments */}
              {wheelSlices.map((slice, idx) => {
                const angle = idx * 60;
                // Calculate wedge paths
                const x1 = 100 + Math.cos((angle * Math.PI) / 180) * 90;
                const y1 = 100 + Math.sin((angle * Math.PI) / 180) * 90;
                const x2 = 100 + Math.cos(((angle + 60) * Math.PI) / 180) * 90;
                const y2 = 100 + Math.sin(((angle + 60) * Math.PI) / 180) * 90;
                
                return (
                  <g key={idx}>
                    <path
                      d={`M 100 100 L ${x1} ${y1} A 90 90 0 0 1 ${x2} ${y2} Z`}
                      fill={slice.color}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    {/* Rotated labels */}
                    <g transform={`rotate(${angle + 30}, 100, 100)`}>
                      <text
                        x="150"
                        y="104"
                        fill="#ffffff"
                        fontFamily="Tajawal"
                        fontSize="10"
                        fontWeight="extrabold"
                        textAnchor="middle"
                      >
                        {slice.label}
                      </text>
                    </g>
                  </g>
                );
              })}
              
              <circle cx="100" cy="100" r="15" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            </svg>
            
            {/* Inner Center Spin Button */}
            <button
              onClick={spinWheel}
              disabled={spinning}
              className="absolute bg-amber-400 hover:bg-amber-500 active:scale-95 disabled:bg-gray-200 disabled:text-gray-400 text-amber-950 font-bold w-12 h-12 rounded-full flex items-center justify-center text-[10px] shadow border-2 border-white select-none cursor-pointer z-10"
            >
              {spinning ? '⏳' : 'دَوّرْ!'}
            </button>
          </div>

          {/* Win Prompt Overlay */}
          {winAmount !== null ? (
            <div className="bg-amber-100 border border-amber-300 p-2.5 rounded-xl text-center max-w-xs mx-auto animate-bounce">
              <p className="text-xs font-bold text-amber-900">🎁 يا للروعة! حصلت على مبلغ مفاجئ:</p>
              <p className="text-lg font-black text-[#064e3b] my-0.5">{winAmount} ج.م</p>
              <button
                onClick={handleClaimWheelWin}
                className="bg-emerald-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-lg shadow hover:bg-emerald-700"
              >
                ✓ نعم، إيداع وتسجيل هذا المبلغ
              </button>
            </div>
          ) : (
            <div className="bg-amber-50/50 p-2.5 rounded-lg border border-amber-100 text-center text-[10px] text-gray-500 w-full max-w-xs">
              🎯 <strong>عجلة التوفير:</strong> تضفي لمسة من المتعة؛ سارع بالضغط على زر الدوران وحوّل الأرقام لمدخرات فعلية!
            </div>
          )}
        </div>
      )}

      {pageIndex === 39 && (
        <div className="flex flex-col h-full justify-between">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">مقاومة الشراء العشوائي</h2>
            <p className="text-xs text-amber-700 font-bold">٣٠ يوماً من الصمود والمحافظة على الانضباط المالي الصارم</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          {/* Grid representing 30 days of no spend challenge */}
          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-6 gap-2 my-4 max-h-[260px]">
            {Array.from({ length: 30 }).map((_, idx) => {
              const day = idx + 1;
              const isChecked = state.noExtraSpendWeek[idx % 7]; // mapped to weekly indices for local caching
              return (
                <button
                  key={day}
                  onClick={() => handleToggleNoSpendDay(idx % 7)}
                  className={`p-1.5 rounded-xl border flex flex-col items-center justify-center transition-all ${
                    isChecked
                      ? 'bg-amber-400 border-amber-500 text-amber-950 font-bold scale-95 shadow-inner'
                      : 'bg-white border-amber-100 text-gray-400 hover:border-amber-300'
                  }`}
                >
                  <span className="text-[9px]">يوم {day}</span>
                  <span className="text-base mt-0.5">{isChecked ? '✓' : '🛒'}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {pageIndex === 40 && (
        <div className="flex flex-col h-full justify-between">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">تحدي تلوين فئات العملات الورقية</h2>
            <p className="text-xs text-amber-700 font-bold">لون الورقة النقدية فور توفير وادخار فئتها في صندوقك</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-2 gap-3.5 my-3 max-h-[290px]">
            {[10, 20, 50, 100, 200].map((val, idx) => {
              const completed = isCurrencyCompleted(idx);
              return (
                <button
                  key={idx}
                  onClick={() => handleToggleCurrency(idx, val)}
                  className={`p-3.5 rounded-xl border-2 flex items-center justify-between text-right relative overflow-hidden transition-all ${
                    completed
                      ? 'bg-gradient-to-l from-emerald-100 to-emerald-50 border-emerald-500 text-[#064e3b] font-bold shadow scale-95'
                      : 'bg-white border-amber-100 text-gray-400 hover:border-amber-300'
                  }`}
                >
                  <div>
                    <span className="text-xs block font-bold">فئة النقد:</span>
                    <span className="text-lg font-black">{val} ج.م</span>
                  </div>
                  <span className="text-3xl">{completed ? '🟢' : '💵'}</span>
                  {completed && (
                    <span className="absolute top-1 right-2 text-[9px] text-emerald-800 bg-emerald-200/50 px-1 rounded font-bold">
                      تم التوفير
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {pageIndex === 41 && (
        <div className="flex flex-col h-full justify-between">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">تحدي الخمس خانات الحرة</h2>
            <p className="text-xs text-amber-700 font-bold">٥ خانات كبرى بمبالغ من اختيارك الحر لتحفز طاقتك</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 space-y-3 my-3">
            {state.fiveSlots.map((item, idx) => (
              <div
                key={item.id}
                className={`p-3 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                  item.completed
                    ? 'bg-amber-100 border-amber-500 text-amber-950 font-bold'
                    : 'bg-white border-amber-200/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    disabled={item.amount <= 0}
                    onChange={() => handleToggleSlot(idx, item.amount)}
                    className="cursor-pointer accent-emerald-600 w-4 h-4"
                  />
                  <span className="text-xs font-bold">بطاقة الخانة الـ {item.id}</span>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={item.amount || ''}
                    disabled={item.completed}
                    onChange={(e) => {
                      const updated = { ...state };
                      updated.fiveSlots[idx].amount = Number(e.target.value);
                      updateState(updated);
                    }}
                    className="w-24 p-1 bg-gray-50 border border-gray-200 rounded text-center text-xs font-extrabold text-[#064e3b] focus:outline-none"
                    placeholder="اكتب مبلغا..."
                  />
                  <span className="text-xs text-gray-400">ج.م</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {pageIndex === 42 && (
        <div className="flex flex-col h-full justify-between">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">تحدي السرعة السريعة (Sprint)</h2>
            <p className="text-xs text-amber-700 font-bold">ادخر مبلغاً محدداً خلال فترة قصيرة لاختبار صلابة انضباطك</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between my-4 space-y-4">
            <div className="bg-white p-4 rounded-xl border border-amber-200/50 shadow-sm space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 mb-1">المبلغ المطلوب للسرعة:</label>
                  <input
                    type="number"
                    value={state.speedChallenge.targetAmount || ''}
                    onChange={(e) => {
                      const updated = { ...state };
                      updated.speedChallenge.targetAmount = Number(e.target.value);
                      updateState(updated);
                    }}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded text-center text-xs font-bold text-amber-800"
                    placeholder="مثال: 500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 mb-1">المهلة الزمنية للتحدي:</label>
                  <input
                    type="text"
                    value={state.speedChallenge.timeframe}
                    onChange={(e) => {
                      const updated = { ...state };
                      updated.speedChallenge.timeframe = e.target.value;
                      updateState(updated);
                    }}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded text-center text-xs font-bold text-gray-800"
                    placeholder="مثال: أسبوعين"
                  />
                </div>
              </div>

              {/* Incremental checkpoints */}
              <div className="flex justify-around items-center gap-2 pt-2 border-t border-dashed border-gray-100">
                {[1, 2, 3, 4, 5].map((checkpoint) => {
                  const chunk = Math.ceil(state.speedChallenge.targetAmount / 5);
                  const isChecked = state.speedChallenge.currentProgress >= checkpoint;
                  return (
                    <button
                      key={checkpoint}
                      onClick={() => {
                        const updated = { ...state };
                        const isNowChecked = !isChecked;
                        updated.speedChallenge.currentProgress = isNowChecked ? checkpoint : checkpoint - 1;
                        
                        const label = `تحدي السرعة - محطة ${checkpoint} بقيمة ${chunk} ج.م`;
                        if (isNowChecked) {
                          onAddTransaction(chunk, label);
                          playCoinDropSound();
                        } else {
                          onRemoveTransaction(label);
                        }
                        updateState(updated);
                      }}
                      className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center shrink-0 w-14 ${
                        isChecked
                          ? 'bg-emerald-600 text-white border-emerald-700 shadow scale-95 font-bold'
                          : 'bg-white border-amber-100 text-gray-400 hover:border-amber-300'
                      }`}
                    >
                      <span className="text-[8px]">محطة {checkpoint}</span>
                      <span className="text-[10px] font-extrabold">{chunk}</span>
                      <span>{isChecked ? '✓' : '⚡'}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#faf5e6] p-3 rounded-lg border border-amber-200/50 text-center text-[10px] italic">
              "السرعة تقاس بالاستجابة الفورية! عند تخصيص مبالغ صغيرة طارئة للتحدي، ستشعر بالحماسة والسرعة لقهر أهدافك بنجاح!"
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
