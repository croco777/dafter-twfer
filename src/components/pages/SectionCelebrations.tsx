import React from 'react';
import { BookletState } from '../../types';

interface PageProps {
  state: BookletState;
  updateState: (state: BookletState) => void;
  onAddTransaction: (amount: number, note: string) => void;
  onRemoveTransaction: (note: string) => void;
  totalSaved: number;
}

export const SectionCelebrations: React.FC<PageProps & { pageIndex: number }> = ({
  pageIndex,
  state,
  totalSaved,
}) => {
  const goalAmount = state.personalData.financialGoal || 1000;
  const progressPercent = Math.min(100, Math.round((totalSaved / goalAmount) * 100));

  // Helper to render celebratory status
  const MilestoneStatus: React.FC<{ targetPerc: number }> = ({ targetPerc }) => {
    const achieved = progressPercent >= targetPerc;
    return (
      <div className={`mt-4 p-3 rounded-xl border text-center ${
        achieved 
          ? 'bg-emerald-50 border-emerald-300 text-emerald-950 animate-pulse' 
          : 'bg-gray-50 border-gray-200 text-gray-400'
      }`}>
        {achieved ? (
          <p className="text-xs font-bold flex items-center justify-center gap-1.5">
            🎉 <span>مبارك! لقد تخطيت حاجز الـ {targetPerc}% بمدخراتك الفعلية!</span>
          </p>
        ) : (
          <p className="text-[10px] italic">
            🔒 هذا الإنجاز مقفل حالياً. سيتوفر وتلونه تلقائياً بمجرد زيادة مدخراتك لتتعدى {targetPerc}% (تحتاج لادخار {(goalAmount * targetPerc) / 100} ج.م على الأقل).
          </p>
        )}
      </div>
    );
  };

  switch (pageIndex) {
    case 26: // وصلت إلى 10%
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl text-center">
          <div className="my-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-500 flex items-center justify-center text-3xl mx-auto animate-bounce text-emerald-700">
              🌱
            </div>
            <h2 className="font-display text-3xl font-extrabold text-[#064e3b]">وصلت إلى 10%</h2>
            <p className="text-amber-700 font-bold text-sm">"أول خطوة حقيقية تمت بنجاح"</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto" />
            
            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
              عشر الطريق تم تمهيده بمدخراتك وصبرك! تذكر دائماً أن أصعب أجزاء الرحلة هو البدء، وها أنت قد انطلقت بقوة وثبات.
            </p>

            <div className="bg-white p-3 rounded-xl border border-amber-100 max-w-xs mx-auto text-xs">
              <p className="text-gray-400 font-bold">المبلغ المسجل عند هذا الإنجاز:</p>
              <p className="text-lg font-extrabold text-[#064e3b] mt-1">
                {(goalAmount * 0.1).toLocaleString('ar-EG')} ج.م
              </p>
            </div>

            <MilestoneStatus targetPerc={10} />
          </div>
        </div>
      );

    case 27: // وصلت إلى 25%
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl text-center">
          <div className="my-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-100 border-2 border-amber-400 flex items-center justify-center text-3xl mx-auto text-amber-700">
              🛡️
            </div>
            <h2 className="font-display text-3xl font-extrabold text-[#064e3b]">وصلت إلى 25%</h2>
            <p className="text-amber-700 font-bold text-sm">"ربع الطريق المالي"</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto" />

            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
              لقد تخطيت ربع المسافة وأصبحت عاداتك المالية أكثر وعياً والتزاماً. مدخراتك تتراكم لتتحول إلى جدار حماية حقيقي لحلمك.
            </p>

            <div className="bg-white p-3 rounded-xl border border-amber-100 max-w-xs mx-auto text-xs">
              <p className="text-gray-400 font-bold">المبلغ المسجل عند ربع المسافة:</p>
              <p className="text-lg font-extrabold text-[#064e3b] mt-1">
                {(goalAmount * 0.25).toLocaleString('ar-EG')} ج.م
              </p>
            </div>

            <MilestoneStatus targetPerc={25} />
          </div>
        </div>
      );

    case 28: // وصلت إلى 50%
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl text-center">
          <div className="my-auto space-y-4">
            <div className="w-24 h-16 mx-auto relative flex items-center justify-center bg-emerald-50 rounded-lg border border-emerald-200">
              <span className="text-4xl text-emerald-600">🗝️</span>
              <span className="text-xl absolute bottom-0 right-2">🔒</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold text-[#064e3b]">منتصف الطريق 50%</h2>
            <p className="text-amber-700 font-bold text-sm">"نصف الخزنة أصبح ممتلئاً بذهبك"</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto" />

            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
              نصف المسافة تكلل بالانتصار والالتزام! شعورك بالمسؤولية يتزايد وحلمك المالي بات في مرمى البصر. متبقي النصف الثاني فقط، وها أنت تملك القوة الكاملة لإنهاء الماراثون بنجاح.
            </p>

            <div className="bg-white p-3 rounded-xl border border-amber-100 max-w-xs mx-auto text-xs">
              <p className="text-gray-400 font-bold">نصف المبلغ الإجمالي المستهدف:</p>
              <p className="text-lg font-extrabold text-[#064e3b] mt-1">
                {(goalAmount * 0.5).toLocaleString('ar-EG')} ج.م
              </p>
            </div>

            <MilestoneStatus targetPerc={50} />
          </div>
        </div>
      );

    case 29: // وصلت إلى 75%
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl text-center">
          <div className="my-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-50 border-2 border-dashed border-amber-500 flex items-center justify-center text-3xl mx-auto text-amber-600 animate-spin-slow">
              🔑
            </div>
            <h2 className="font-display text-3xl font-extrabold text-[#064e3b]">وصلت إلى 75%</h2>
            <p className="text-amber-700 font-bold text-sm">"المفتاح يقترب من قفل الخزنة"</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto" />

            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
              ثلاثة أرباع الطريق انطوت تحت أقدام عزمك وإصرارك المتين! لم يتبقَ الكثير، خطوتك الكبرى القادمة هي الفوز المطلق.
            </p>

            <div className="bg-white p-3 rounded-xl border border-amber-100 max-w-xs mx-auto text-xs">
              <p className="text-gray-400 font-bold">المبلغ المدخر عند الوصول لـ 75%:</p>
              <p className="text-lg font-extrabold text-[#064e3b] mt-1">
                {(goalAmount * 0.75).toLocaleString('ar-EG')} ج.م
              </p>
            </div>

            <MilestoneStatus targetPerc={75} />
          </div>
        </div>
      );

    case 30: // وصلت إلى 90%
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl text-center">
          <div className="my-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#064e3b] flex items-center justify-center text-3xl mx-auto text-amber-400 border border-amber-500">
              ⚡
            </div>
            <h2 className="font-display text-3xl font-extrabold text-[#064e3b]">وصلت إلى 90%</h2>
            <p className="text-amber-700 font-bold text-sm">"أنت على بعد خطوة واحدة فقط"</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto" />

            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
              الخزنة تكاد تكتمل بالتمام والكمال! حلمك يوشك أن يرى النور، وسرعان ما ستفتح بيدك أبواب التمكين والنجاح المالي الذي صنعته بنفسك.
            </p>

            <div className="bg-white p-3 rounded-xl border border-amber-100 max-w-xs mx-auto text-xs">
              <p className="text-gray-400 font-bold">المبلغ المسجل عند حافة النهاية:</p>
              <p className="text-lg font-extrabold text-[#064e3b] mt-1">
                {(goalAmount * 0.9).toLocaleString('ar-EG')} ج.م
              </p>
            </div>

            <MilestoneStatus targetPerc={90} />
          </div>
        </div>
      );

    case 31: // وصلت إلى 100%
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-gradient-to-b from-[#064e3b] to-[#045f43] text-[#faf7f0] rounded-xl text-center relative overflow-hidden">
          {/* Confetti graphics */}
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <div className="absolute top-10 left-10 w-2 h-2 bg-yellow-400 rounded-full animate-ping" />
            <div className="absolute top-24 right-12 w-3 h-3 bg-red-400 rounded-full animate-bounce" />
            <div className="absolute bottom-16 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          </div>

          <div className="my-auto space-y-4 relative z-10">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-600 text-amber-950 flex items-center justify-center text-5xl mx-auto shadow-lg border-2 border-white animate-bounce">
              👑
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-amber-400">فتحت الخزنة! 100%</h2>
            <p className="text-white font-bold text-base tracking-wide">"حققت حلمي وفتحت الخزنة بالكامل"</p>
            <div className="w-32 h-0.5 bg-amber-400 mx-auto" />

            <p className="text-xs text-gray-100 max-w-sm mx-auto leading-relaxed opacity-90">
              تهانينا الحارة لك! لقد انتصر عزمك العتيد وصبرك اللامتناهي. هذا المبلغ ليس مجرد ورقة نقدية، بل هو وثيقة فخر وشهادة حية على قوتك وقدرتك على مواجهة التحديات المالية بذكاء واحترافية.
            </p>

            <div className="bg-white/10 p-4 rounded-xl border border-white/20 max-w-xs mx-auto text-xs">
              <p className="text-amber-300 font-bold text-xs">إجمالي المبلغ الذي تم ادخاره بنجاح باهر:</p>
              <p className="text-2xl font-black text-amber-400 mt-1">
                {goalAmount.toLocaleString('ar-EG')} ج.م
              </p>
            </div>

            <div className="pt-2">
              <span className="text-xs bg-amber-500 text-amber-950 font-bold px-4 py-1.5 rounded-full shadow-md animate-pulse inline-block">
                🏆 بطل الادخار الحقيقي لعام ٢٠٢٦ 🏆
              </span>
            </div>
          </div>
        </div>
      );

    default:
      return <div>الصفحة غير متوفرة</div>;
  }
};
