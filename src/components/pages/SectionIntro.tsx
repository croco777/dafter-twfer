import React from 'react';
import { BookletState } from '../../types';
import { JarOfCoinsSVG, CrownSVG, SparklesSVG } from '../SpecialSVGs';

interface PageProps {
  state: BookletState;
  updateState: (state: BookletState) => void;
  onAddTransaction: (amount: number, note: string) => void;
  onRemoveTransaction: (note: string) => void;
  totalSaved: number;
}

export const SectionIntro: React.FC<PageProps & { pageIndex: number }> = ({
  pageIndex,
  state,
  updateState,
  totalSaved,
}) => {
  const targetGoal = state.personalData.financialGoal || 1;
  const progressPercent = Math.min(100, Math.round((totalSaved / targetGoal) * 100));

  switch (pageIndex) {
    case 1: // الغلاف الأمامي
      return (
        <div className="flex flex-col items-center justify-between h-full py-6 px-4 text-center select-none bg-gradient-to-b from-[#fdfbf7] to-[#f5f2eb] rounded-xl relative overflow-hidden">
          {/* Top border decor */}
          <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-r from-[#045f43] via-[#d97706] to-[#045f43]" />
          
          <div className="mt-4 flex flex-col items-center">
            <CrownSVG className="w-12 h-12 mb-2 text-amber-500 animate-bounce" />
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#064e3b] tracking-wider mb-2">
              دفتر التوفير
            </h1>
            <p className="text-amber-700 font-medium text-lg border-b border-amber-200 pb-2 px-6">
              "افتح الخزنة وحقق حلمك"
            </p>
          </div>

          <div className="my-6 relative flex items-center justify-center w-full">
            <JarOfCoinsSVG progress={progressPercent} />
          </div>

          {/* Slogan card */}
          <div className="bg-[#064e3b] text-[#fdfbf7] py-2.5 px-6 rounded-lg shadow-sm max-w-sm mx-auto mb-4 border border-amber-500/30">
            <p className="text-xs text-amber-300 tracking-widest mb-0.5">شعار الرحلة</p>
            <p className="font-serif text-sm italic">"خطوة صغيرة كل يوم تصنع فرقاً كبيراً"</p>
          </div>

          {/* Progress Indicator matching uploaded layout */}
          <div className="w-full max-w-sm px-6 mb-4">
            <div className="flex justify-between items-center text-xs font-bold text-[#064e3b] mb-1.5">
              <span>نسبة الوصول إلى هدفك</span>
              <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">{progressPercent}%</span>
            </div>
            
            {/* Custom styled progress bar */}
            <div className="h-6 bg-amber-100/50 rounded-full p-1 border border-amber-200 flex items-center">
              <div 
                className="h-full bg-gradient-to-r from-[#047857] to-[#10b981] rounded-full transition-all duration-1000 ease-out flex items-center justify-end px-2"
                style={{ width: `${progressPercent}%` }}
              >
                {progressPercent > 10 && (
                  <div className="w-2 h-2 rounded-full bg-white animate-ping" />
                )}
              </div>
            </div>
            
            {/* Legend ticks */}
            <div className="flex justify-between text-[10px] font-bold text-[#045f43]/70 px-1 mt-1">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>
          
          <p className="text-[10px] text-gray-400 font-mono">دفتر توفير تفاعلي فاخر - طبعة ٢٠٢٦</p>
        </div>
      );

    case 2: // صفحة الترحيب
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl relative">
          <div className="text-center mb-6">
            <SparklesSVG className="w-8 h-8 mx-auto text-amber-500 mb-1" />
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">رحلتك تبدأ من هنا</h2>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="bg-[#faf5e6] p-4 rounded-xl border-r-4 border-[#047857] shadow-sm">
                <p className="text-[#064e3b] font-bold text-sm mb-1.5">أهلاً بك في رحلتك المالية الجديدة!</p>
                <p className="text-gray-600 text-xs leading-relaxed">
                  هذا الدفتر صُمم خصيصاً ليكون رفيقك الدائم في رحلة تحقيق الطموحات. الادخار ليس مجرد حرمان من الإنفاق، بل هو تخصيص واعي للموارد لتأمين أحلام أكبر وأكثر استدامة.
                </p>
              </div>

              <div className="bg-[#faf5e6] p-4 rounded-xl border-r-4 border-amber-500 shadow-sm">
                <p className="text-amber-800 font-bold text-sm mb-1.5">الحكمة الذهبية</p>
                <p className="text-gray-600 text-xs italic leading-relaxed">
                  "المال خادمٌ جيد لكنه سيدٌ سيء. ابدأ اليوم بوضع الخطة، ودع المال يعمل لأجلك ولأجل حلمك."
                </p>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-xs font-bold text-[#064e3b] mb-1.5">اكتب هنا شعارك أو شعورك في بداية هذه الرحلة:</label>
              <textarea
                value={state.personalData.dreamReason || ''}
                onChange={(e) => {
                  const updated = { ...state };
                  updated.personalData.dreamReason = e.target.value;
                  updateState(updated);
                }}
                className="w-full h-24 p-3 text-xs bg-white border border-amber-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#047857] text-blue-900 placeholder-gray-400 font-serif leading-6"
                placeholder="مثال: سألتزم بالادخار لشراء حاسوبي المحمول الجديد وتطوير مهاراتي الرقمية..."
                style={{
                  backgroundImage: 'linear-gradient(#f0ebe1 1px, transparent 1px)',
                  backgroundSize: '100% 24px',
                }}
              />
            </div>
            
            <div className="mt-4 flex justify-around items-center opacity-60 text-[#064e3b]">
              <div className="flex items-center gap-1.5 text-xs">
                <span>🔑</span>
                <span>افتح الخزنة</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <span>🎯</span>
                <span>حقق الهدف</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 3: // كيف تستخدم الدفتر؟
      const steps = [
        {
          num: '١',
          title: 'حدد هدفك المالي بدقة',
          desc: 'اكتب المبلغ الإجمالي الذي تطمح لتوفيره، وحدد زمناً منطقياً للوصول إليه في صفحة بياناتي.',
          icon: '🎯',
        },
        {
          num: '٢',
          title: 'اختر تحديات الادخار المفضلة',
          desc: 'يحتوي الدفتر على تحدي 30 يوماً، تحدي العملات، وغيرها. اختر ما يناسب نمط حياتك.',
          icon: '🎲',
        },
        {
          num: '٣',
          title: 'ادخر وتفاعل مع الدفتر',
          desc: 'عند ادخار أي مبلغ، تفاعل مع الصفحة المخصصة بتلوين العملات أو الخانات وسجل العملية فوراً.',
          icon: '✍️',
        },
        {
          num: '٤',
          title: 'افتح الخزنة واحتفل بإنجازك',
          desc: 'تابع مؤشر التقدم، ومع كل علامة فارقة احصل على شارت ومكافآت وصولاً لـ 100%.',
          icon: '🔑',
        },
      ];

      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">كيف تستخدم الدفتر؟</h2>
            <p className="text-xs text-amber-700">٤ خطوات بسيطة للبدء في رحلة النجاح المالي</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 my-2">
            {steps.map((step) => (
              <div 
                key={step.num}
                className="bg-white p-3.5 rounded-xl border border-amber-200/40 shadow-sm flex gap-3 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-lg shrink-0">
                  {step.icon}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="font-bold text-amber-600 text-xs bg-amber-100 px-1.5 py-0.5 rounded-full">{step.num}</span>
                    <h3 className="font-bold text-xs text-[#064e3b]">{step.title}</h3>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#064e3b] text-[#faf7f0] p-3 rounded-lg text-center text-xs">
            💡 <strong className="text-amber-300">ملاحظة ذكية:</strong> يمكنك التنقل بحرية بين الصفحات واستخدام التحديات المتنوعة في آنٍ واحد لتسريع وتيرة الادخار!
          </div>
        </div>
      );

    case 4: // صفحة بياناتي
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl relative">
          <div className="text-center mb-6">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">بيانات رحلتي</h2>
            <p className="text-xs text-amber-700">سجل عهد الالتزام بالادخار وتتبع المواعيد</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#064e3b] mb-1">الاسم الكامل للمدخر:</label>
              <input
                type="text"
                value={state.personalData.name}
                onChange={(e) => {
                  const updated = { ...state };
                  updated.personalData.name = e.target.value;
                  updateState(updated);
                }}
                className="w-full p-2.5 bg-white border border-amber-200 rounded-lg text-xs font-bold text-blue-900 focus:outline-none focus:ring-1 focus:ring-[#047857]"
                placeholder="اكتب اسمك هنا للبدء..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">تاريخ بداية الرحلة:</label>
                <input
                  type="date"
                  value={state.personalData.startDate}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.personalData.startDate = e.target.value;
                    updateState(updated);
                  }}
                  className="w-full p-2 bg-white border border-amber-200 rounded-lg text-xs font-bold text-blue-900 focus:outline-none focus:ring-1 focus:ring-[#047857]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#064e3b] mb-1">تاريخ الوصول المستهدف:</label>
                <input
                  type="date"
                  value={state.personalData.endDate}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.personalData.endDate = e.target.value;
                    updateState(updated);
                  }}
                  className="w-full p-2 bg-white border border-amber-200 rounded-lg text-xs font-bold text-blue-900 focus:outline-none focus:ring-1 focus:ring-[#047857]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#064e3b] mb-1">المبلغ المالي الإجمالي المستهدف (ج.م):</label>
              <div className="relative">
                <input
                  type="number"
                  value={state.personalData.financialGoal || ''}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.personalData.financialGoal = Number(e.target.value);
                    updateState(updated);
                  }}
                  className="w-full p-2.5 pl-12 bg-white border border-amber-200 rounded-lg text-xs font-bold text-amber-700 focus:outline-none focus:ring-1 focus:ring-[#047857]"
                  placeholder="مثال: 10000"
                />
                <span className="absolute left-3 top-2 text-xs font-bold text-gray-400">ج.م</span>
              </div>
            </div>

            <div className="bg-[#faf5e6] p-3.5 rounded-lg border border-amber-200/50 text-center">
              <p className="text-[11px] text-amber-900 font-bold">عهد الالتزام الشخصي:</p>
              <p className="text-[10px] text-gray-500 mt-1 italic">
                "أنا المدخر المذكور أعلاه، ألتزم بموجب هذا الدفتر بتنفيذ تحديات التوفير بكل شغف وإصرار ومتابعة مدخراتي بانتظام للوصول لحلمي بنجاح."
              </p>
            </div>
          </div>
        </div>
      );

    case 5: // صفحة حلمي
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl relative">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">لماذا أريد التوفير؟</h2>
            <p className="text-xs text-amber-700">ارسم حلمك المالي واكتب تفاصيله التي تحفزك يومياً</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col gap-4">
            <div className="bg-[#faf5e6] p-4 rounded-xl border border-amber-200 flex items-center gap-4">
              <div className="text-3xl">🌟</div>
              <p className="text-[11px] text-[#064e3b] leading-relaxed">
                الحلم هو الوقود المعنوي الحقيقي للادخار. تذكر دائماً أنك لا تقتطع المال من يومك، بل تشتريه لغدك وتحوله إلى حقيقة ملموسة!
              </p>
            </div>

            <div className="flex-1">
              <label className="block text-xs font-bold text-[#064e3b] mb-1">اكتب هنا تفاصيل حلمك المالي بحرية:</label>
              <textarea
                value={state.customGoals.goalDescription}
                onChange={(e) => {
                  const updated = { ...state };
                  updated.customGoals.goalDescription = e.target.value;
                  updateState(updated);
                }}
                className="w-full h-44 p-4 text-xs bg-white border border-amber-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#047857] text-blue-900 placeholder-gray-400 font-serif leading-6"
                placeholder="اكتب هنا حلمك... مثلاً: أرغب في السفر لأداء العمرة برفقة والدتي العزيزة، أو بدء عملي التجاري الصغير عبر شراء حاسوب بمواصفات عالية والاشتراك في دورة تدريبية متميزة..."
                style={{
                  backgroundImage: 'linear-gradient(#f0ebe1 1px, transparent 1px)',
                  backgroundSize: '100% 24px',
                }}
              />
            </div>
            
            <div className="flex justify-around text-center mt-2 text-xs font-bold text-amber-700">
              <div className="flex flex-col items-center">
                <span>🎯</span>
                <span className="text-[10px] text-gray-500 mt-0.5">حدد الهدف</span>
              </div>
              <div className="flex flex-col items-center">
                <span>⭐</span>
                <span className="text-[10px] text-gray-500 mt-0.5">انطلق بشغف</span>
              </div>
              <div className="flex flex-col items-center">
                <span>🔑</span>
                <span className="text-[10px] text-gray-500 mt-0.5">افتح الخزنة</span>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return <div>الصفحة غير متوفرة</div>;
  }
};
