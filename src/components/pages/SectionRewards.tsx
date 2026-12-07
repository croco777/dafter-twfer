import React from 'react';
import { BookletState } from '../../types';
import { playGoldRewardSound } from '../../utils/audio';

interface PageProps {
  state: BookletState;
  updateState: (state: BookletState) => void;
  onAddTransaction: (amount: number, note: string) => void;
  onRemoveTransaction: (note: string) => void;
  totalSaved: number;
}

export const SectionRewards: React.FC<PageProps & { pageIndex: number }> = ({
  pageIndex,
  state,
  updateState,
  totalSaved,
}) => {
  const goalAmount = state.personalData.financialGoal || 1000;
  const progressPercent = Math.min(100, Math.round((totalSaved / goalAmount) * 100));

  // Toggle rewards claim
  const handleToggleReward = (idx: number) => {
    const updated = { ...state };
    const isCompleted = !updated.rewards[idx].completed;
    updated.rewards[idx].completed = isCompleted;
    updateState(updated);
    if (isCompleted) {
      playGoldRewardSound();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  switch (pageIndex) {
    case 43: // مكافأتي الأولى
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">مكافأتي الأولى (10%)</h2>
            <p className="text-xs text-amber-700 font-bold">كافئ نفسك فور تخطي عتبة الـ 10% بمكافأة لطيفة وبسيطة</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between my-2">
            <div className="space-y-4">
              <div className="bg-[#faf5e6] p-3 rounded-lg border border-amber-200 text-xs">
                💡 <strong className="text-amber-900">أفكار لمكافآت بسيطة:</strong> تناول مشروبك المفضل مع صديق، شراء كتاب تود قراءته، أو الذهاب في نزهة مسائية ممتعة. لا تبدد وفرك بل احتفل رمزياً!
              </div>

              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">اكتب هنا مكافأتك التي تختارها بنفسك:</label>
                <input
                  type="text"
                  value={state.rewards[0]?.reward || ''}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.rewards[0].reward = e.target.value;
                    updateState(updated);
                  }}
                  className="w-full p-2.5 bg-white border border-amber-200 rounded-lg text-xs font-bold text-blue-950"
                  placeholder="مثال: شراء الشوكولاتة الفاخرة والاستمتاع بقراءة كتاب جديد..."
                />
              </div>
            </div>

            <button
              onClick={() => handleToggleReward(0)}
              className={`w-full py-3 rounded-xl border font-bold text-xs transition-all ${
                state.rewards[0]?.completed
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-inner'
                  : 'bg-white border-amber-300 text-[#064e3b] hover:bg-amber-50/10'
              }`}
            >
              {state.rewards[0]?.completed ? '✓ تم الحصول على المكافأة بنجاح!' : '🎁 اضغط هنا للمطالبة بالمكافأة وتفعيل الإنجاز'}
            </button>
          </div>
        </div>
      );

    case 44: // مكافأة منتصف الطريق
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">مكافأة منتصف الطريق (50%)</h2>
            <p className="text-xs text-amber-700 font-bold">بلوغ نصف المسافة يتطلب دعماً معنوياً أقوى لمواصلة المسير</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between my-2">
            <div className="space-y-4">
              <div className="bg-[#faf5e6] p-3 rounded-lg border border-amber-200 text-xs">
                💡 <strong className="text-amber-900">نصف الطريق انتصار:</strong> تستحق الآن مكافأة متوسطة الحجم كشراء ملابس تودها، أو زيارة مكان ترفيهي لم تذره منذ زمن لتبقى طاقتك متقدة.
              </div>

              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">حدد هنا مكافأة نصف الطريق:</label>
                <input
                  type="text"
                  value={state.rewards[1]?.reward || ''}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.rewards[1].reward = e.target.value;
                    updateState(updated);
                  }}
                  className="w-full p-2.5 bg-white border border-amber-200 rounded-lg text-xs font-bold text-blue-950"
                  placeholder="مثال: حجز عشاء مميز مع العائلة بنهاية الأسبوع..."
                />
              </div>
            </div>

            <button
              onClick={() => handleToggleReward(1)}
              className={`w-full py-3 rounded-xl border font-bold text-xs transition-all ${
                state.rewards[1]?.completed
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-white border-amber-300 text-[#064e3b] hover:bg-amber-50/10'
              }`}
            >
              {state.rewards[1]?.completed ? '✓ تم نيل مكافأة منتصف الطريق!' : '🎁 اضغط هنا للمطالبة بمكافأة نصف الطريق'}
            </button>
          </div>
        </div>
      );

    case 45: // مكافأة الوصول
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">جائزة الإنجاز الأكبر (100%)</h2>
            <p className="text-xs text-amber-700 font-bold">لحظة الاحتفال العظمى بالوصول إلى خط النهاية والتمكين المالي</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between my-2">
            <div className="space-y-4">
              <div className="bg-[#faf5e6] p-3 rounded-lg border border-amber-200 text-xs leading-relaxed">
                🎉 <strong className="text-amber-900">حققت حلمك بالكامل:</strong> لقد وفرت مبلغ <strong className="text-emerald-700">{goalAmount} ج.م</strong> بنجاح باهر! اكتب كيف ستنفق هذا المبلغ بحكمة، أو كيف ستستثمره لتنمية ثروتك الإضافية.
              </div>

              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">خطتي الكبرى لاستخدام المبلغ الإجمالي المدخر:</label>
                <textarea
                  value={state.rewards[2]?.reward || ''}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.rewards[2].reward = e.target.value;
                    updateState(updated);
                  }}
                  className="w-full h-24 p-3 text-xs bg-white border border-amber-200 rounded-lg focus:outline-none text-blue-950 leading-relaxed font-serif"
                  placeholder="مثال: سأقوم بشراء الحاسوب الجديد لتعلم تصميم المواقع وبدء ربح دخلي الخاص..."
                  style={{
                    backgroundImage: 'linear-gradient(#f0ebe1 1px, transparent 1px)',
                    backgroundSize: '100% 24px',
                  }}
                />
              </div>
            </div>

            <button
              onClick={() => handleToggleReward(2)}
              className={`w-full py-3 rounded-xl border font-bold text-xs transition-all ${
                state.rewards[2]?.completed
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 border-amber-500 shadow-md'
                  : 'bg-white border-amber-300 text-[#064e3b] hover:bg-amber-50/10'
              }`}
            >
              {state.rewards[2]?.completed ? '👑 مبروك! تم توثيق الفوز الأكبر وبدء الاستثمار الحقيقي!' : '🏆 اضغط للمطالبة بجائزة تحقيق الحلم النهائي'}
            </button>
          </div>
        </div>
      );

    case 46: // ماذا تعلمت؟
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">ماذا تعلمت من الرحلة؟</h2>
            <p className="text-xs text-amber-700 font-bold">دوّن أهم ثلاثة دروس وحقائق مالية اكتسبتها في حياتك اليومية</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 space-y-3.5 my-2">
            {state.learnedThings.map((thing, idx) => (
              <div key={idx} className="bg-white p-3 rounded-xl border border-amber-100 shadow-sm flex gap-3">
                <span className="w-6 h-6 rounded-full bg-[#064e3b] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  value={thing}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.learnedThings[idx] = e.target.value;
                    updateState(updated);
                  }}
                  className="w-full text-xs font-bold text-blue-900 border-b border-dashed border-gray-200 focus:border-emerald-500 focus:outline-none pb-1 font-serif"
                  placeholder={`الدرس رقم ${idx + 1} الذي تعلمته...`}
                />
              </div>
            ))}
          </div>

          <div className="bg-[#faf5e6] p-3 rounded-lg border border-amber-100 text-center text-[10px] text-gray-500">
            📝 التدوين يرسخ الدروس المكتسبة في العقل اللاوعي لتصبح منهج حياة دائم لك!
          </div>
        </div>
      );

    case 47: // ما الذي تغير؟
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">كيف تغيرت عاداتي؟</h2>
            <p className="text-xs text-amber-700 font-bold">مقارنة نفسية وتطبيقية لنمط حياتك بين البداية واليوم</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between my-2">
            <div>
              <label className="block text-xs font-bold text-[#064e3b] mb-1.5">اكتب هنا التغيير الحقيقي الذي تلمسه في سلوكك المالي الشخصي:</label>
              <textarea
                value={state.changedThings}
                onChange={(e) => {
                  const updated = { ...state };
                  updated.changedThings = e.target.value;
                  updateState(updated);
                }}
                className="w-full h-44 p-3.5 text-xs bg-white border border-amber-200 rounded-lg focus:outline-none text-blue-900 leading-6 font-serif"
                placeholder="مثال: أصبحت قادراً على كبح رغباتي الاستهلاكية العاجلة، وصارت عملية الادخار بالنسبة لي متعة ذهنية وسلوكاً يومياً تلقائياً لا يتطلب مجهوداً شاقاً..."
                style={{
                  backgroundImage: 'linear-gradient(#f0ebe1 1px, transparent 1px)',
                  backgroundSize: '100% 24px',
                }}
              />
            </div>

            <div className="bg-[#faf5e6] p-3 rounded-lg text-center text-[11px] text-emerald-800 font-bold border border-amber-200/50">
              🌱 تهانينا! هذا التغير في العادات هو الثروة العظمى الحقيقية التي سترافقك طوال العمر.
            </div>
          </div>
        </div>
      );

    case 48: // هدفي القادم
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">هدفي المالي القادم</h2>
            <p className="text-xs text-amber-700 font-bold">بذرة الطموح الجديد لتبقى دفة التقدم متجهة دائماً للأمام</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between my-2">
            <div className="space-y-4">
              <div className="bg-[#faf5e6] p-3.5 rounded-lg border border-amber-200 text-xs">
                ⭐ <strong className="text-amber-900">الاستمرارية هي مفتاح الثراء:</strong> النجاح يولد النجاح. ها قد كسرت حاجز الخوف والشك، وأنت مؤهل الآن لوضع خطط مالية أكبر وتحديات ادخار أكثر تشويقاً!
              </div>

              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">صياغة هدفي المالي القادم بالكامل:</label>
                <textarea
                  value={state.nextGoal}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.nextGoal = e.target.value;
                    updateState(updated);
                  }}
                  className="w-full h-32 p-3 text-xs bg-white border border-amber-200 rounded-lg focus:outline-none text-blue-950 leading-relaxed font-serif"
                  placeholder="اكتب هنا هدفك القادم بالتفصيل... مثلاً: سأدخر 20000 ج.م للاستثمار في مشروع مستقل أو تكوين محفظة استثمارية متنوعة..."
                  style={{
                    backgroundImage: 'linear-gradient(#f0ebe1 1px, transparent 1px)',
                    backgroundSize: '100% 24px',
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-around opacity-60 text-xs font-bold text-[#064e3b]">
              <span>🎯 هدف جديد</span>
              <span>🚀 قمة جديدة</span>
              <span>🌟 نجاح متجدد</span>
            </div>
          </div>
        </div>
      );

    case 49: // شهادة الإنجاز
      return (
        <div className="flex flex-col h-full py-6 px-4 bg-white rounded-xl border-4 border-double border-amber-400 p-6 relative print:p-0 print:border-none print:shadow-none select-none text-center">
          {/* Royal Corner Accents for Certificate */}
          <div className="absolute top-2 right-2 text-amber-500 font-serif text-xl">⚜️</div>
          <div className="absolute top-2 left-2 text-amber-500 font-serif text-xl">⚜️</div>
          <div className="absolute bottom-2 right-2 text-amber-500 font-serif text-xl">⚜️</div>
          <div className="absolute bottom-2 left-2 text-amber-500 font-serif text-xl">⚜️</div>

          <div className="my-auto space-y-3.5 print-section">
            <p className="text-[10px] text-amber-700 tracking-widest font-bold">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
            <h1 className="font-display text-2xl font-black text-[#064e3b] border-b border-amber-200 pb-2">
              شَهَادَةُ إِنْجَازٍ مَالِيّ
            </h1>
            
            <p className="text-xs text-gray-400 font-bold">تَمْنَحُ هَذِهِ الشَّهَادَةُ بِكُلِّ فَخْرٍ وَاعْتِزَازٍ إِلَى:</p>
            
            <p className="font-display text-2xl font-bold text-amber-800 underline my-2">
              {state.personalData.name || 'بطل التوفير المجتهد'}
            </p>
            
            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
              تقديراً لالتزامه البطولي وصبره المتواصل ومثابرته العظيمة في تخطي كافة تحديات الادخار، ونجاحه الباهر في تحقيق كامل المبلغ المستهدف والبالغ وقدره:
            </p>
            
            <div className="bg-[#064e3b] text-amber-400 py-2.5 px-6 rounded-lg font-bold text-base max-w-xs mx-auto shadow border border-amber-500">
              {goalAmount.toLocaleString('ar-EG')} جُنَيْه مُصْرِيّ
            </div>
            
            <p className="text-[10px] text-gray-400 italic">
              مُنِحَتْ هَذِهِ الشَّهَادَةُ فِي يَوْمِ {state.personalData.endDate} كَوَثِيقَةِ فَخْرٍ وَبَدايَةٍ لِرِحْلَةِ الثَّرَاءِ الذَّكِيّ.
            </p>

            {/* Simulated signatures */}
            <div className="flex justify-around items-center pt-4 text-[9px] text-gray-400 font-mono">
              <div className="flex flex-col items-center">
                <span className="font-serif italic text-emerald-800 text-xs">إدارة الادخار</span>
                <span className="w-16 h-0.5 bg-gray-200 my-1" />
                <span>طبعة ٢٠٢٦</span>
              </div>
              
              {/* Golden Stamp Motif */}
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-amber-500 flex items-center justify-center text-amber-600 font-bold bg-amber-50 shadow-inner">
                ★ ثراء ★
              </div>

              <div className="flex flex-col items-center">
                <span className="font-serif italic text-amber-700 text-xs">توقيع المدخر</span>
                <span className="w-16 h-0.5 bg-gray-200 my-1" />
                <span className="font-bold text-blue-900">{state.personalData.name ? '✓ مُوَقّع' : 'ـــــــ'}</span>
              </div>
            </div>

            {/* Print trigger */}
            <div className="pt-2 print:hidden">
              <button
                onClick={handlePrint}
                className="bg-amber-500 hover:bg-amber-600 text-amber-950 font-bold text-[10px] py-1.5 px-6 rounded-full shadow transition-all flex items-center justify-center gap-1.5 mx-auto"
              >
                🖨️ طباعة الشهادة الملكية (PDF)
              </button>
            </div>
          </div>
        </div>
      );

    case 50: // الصفحة الأخيرة
      return (
        <div className="flex flex-col justify-between h-full py-8 px-6 text-center bg-gradient-to-b from-[#fdfbf7] to-[#f4f0e6] rounded-xl relative overflow-hidden select-none">
          {/* Subtle gold lines */}
          <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-r from-[#d97706] via-[#064e3b] to-[#d97706]" />

          <div className="mt-8 space-y-1.5">
            <span className="text-4xl">👑</span>
            <h1 className="font-display text-4xl font-black text-[#064e3b]">هذه ليست النهاية</h1>
            <p className="text-amber-800 font-bold text-sm">"هدف جديد، حلم جديد، رحلة جديدة"</p>
          </div>

          <div className="my-6">
            <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-3xl mx-auto shadow border border-amber-200">
              🔑
            </div>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed mt-4">
              كل نهاية هي بداية لمستوى أكبر وأكثر تحدياً. لقد أصبحت اليوم تمتلك المفاتيح الذهبية للتحكم في ميزانيتك، ووعيك المالي بات درعك الواقي ومفتاحك لفتح آفاق النجاح اللامحدود.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-[#064e3b] text-[#faf7f0] py-2 px-6 rounded-lg text-xs max-w-xs mx-auto shadow border border-amber-500/20">
              <p className="italic">"القوة المالية الحقيقية تبدأ من انضباط العقل وتكرار السلوك الصحيح"</p>
            </div>
            
            <p className="text-[9px] text-gray-400 font-mono tracking-wider">
              صُمم وصُنِعَ بِكُلّ حُبّ لِمُساعَدَتِكَ عَلى تَحْقِيقِ أَحْلامِكَ © ٢٠٢٦
            </p>
          </div>
        </div>
      );

    default:
      return <div>الصفحة غير متوفرة</div>;
  }
};
