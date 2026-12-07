import { BookletState } from '../types';

export const getInitialState = (): BookletState => {
  return {
    personalData: {
      name: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 3 months default
      financialGoal: 10000,
      dreamReason: '',
    },
    daySavings30: Array.from({ length: 30 }, (_, i) => ({
      day: i + 1,
      amount: (i + 1) * 10, // progressive: 10, 20, 30...
      completed: false,
    })),
    weekSavings7: [
      { day: 'السبت', amount: 50, completed: false },
      { day: 'الأحد', amount: 50, completed: false },
      { day: 'الاثنين', amount: 50, completed: false },
      { day: 'الثلاثاء', amount: 50, completed: false },
      { day: 'الأربعاء', amount: 50, completed: false },
      { day: 'الخميس', amount: 50, completed: false },
      { day: 'الجمعة', amount: 100, completed: false },
    ],
    coins: Array.from({ length: 24 }, (_, i) => {
      const values = [5, 10, 20, 50, 100, 200];
      return {
        id: i + 1,
        value: values[i % values.length],
        completed: false,
      };
    }),
    safeParts: Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      value: (i + 1) * 50,
      completed: false,
    })),
    keySuccessParts: Array.from({ length: 5 }, (_, i) => {
      const percentages = [10, 25, 50, 75, 100];
      return {
        id: i + 1,
        percentage: percentages[i],
        completed: false,
      };
    }),
    targetRings: Array.from({ length: 4 }, (_, i) => ({
      id: i + 1,
      percentage: (i + 1) * 25,
      completed: false,
    })),
    tenSteps: Array.from({ length: 10 }, (_, i) => ({
      step: i + 1,
      amount: (i + 1) * 100,
      completed: false,
    })),
    twentySteps: Array.from({ length: 20 }, (_, i) => ({
      step: i + 1,
      amount: (i + 1) * 50,
      completed: false,
    })),
    fiftySteps: Array.from({ length: 50 }, (_, i) => ({
      step: i + 1,
      amount: (i + 1) * 20,
      completed: false,
    })),
    chooseAmounts: Array.from({ length: 15 }, (_, i) => ({
      id: i + 1,
      amount: 0,
      completed: false,
    })),
    expenses: [],
    avoidableExpenses: [
      { id: '1', item: 'قهوة يومية من المقهى الخارجي', alternative: 'صنع القهوة في المنزل بأكواب مخصصة', savedAmount: 150 },
      { id: '2', item: 'الوجبات السريعة المتكررة', alternative: 'تجهيز وجبات صحية أسبوعية وتناولها بالعمل', savedAmount: 300 },
      { id: '3', item: 'اشتراكات ترفيهية غير مستخدمة', alternative: 'إلغاء الاشتراكات والاعتماد على باقة أساسية واحدة', savedAmount: 100 },
    ],
    noExtraSpendWeek: Array(7).fill(false),
    smartPurchaseAnswers: [
      { id: 1, question: 'هل أحتاج هذا الشيء فعلاً أم هو مجرد رغبة مؤقتة؟', answer: '' },
      { id: 2, question: 'هل يمكنني تأجيل الشراء لمدة 48 ساعة للتفكير بروية؟', answer: '' },
      { id: 3, question: 'هل يتوفر بديل أقل تكلفة أو هل أملك شيئاً مشابهاً يؤدي الغرض؟', answer: '' },
    ],
    shoppingList: [],
    savingLog: [],
    monthlySummary: [
      { month: 'يناير', amount: 0 },
      { month: 'فبراير', amount: 0 },
      { month: 'مارس', amount: 0 },
      { month: 'أبريل', amount: 0 },
      { month: 'مايو', amount: 0 },
      { month: 'يونيو', amount: 0 },
      { month: 'يوليو', amount: 0 },
      { month: 'أغسطس', amount: 0 },
      { month: 'سبتمبر', amount: 0 },
      { month: 'أكتوبر', amount: 0 },
      { month: 'نوفمبر', amount: 0 },
      { month: 'ديسمبر', amount: 0 },
    ],
    bestMonth: {
      month: '',
      amount: 0,
      reason: '',
    },
    biggestAchievement: {
      amount: 0,
      date: '',
      feeling: '',
    },
    firstAchievement: {
      amount: 0,
      date: '',
      note: '',
    },
    badges: [
      {
        id: 'badge_1',
        title: 'الخطوة الأولى',
        description: 'وفرت أول مبلغ وسجلته في الدفتر',
        unlocked: false,
        icon: 'Sparkles',
      },
      {
        id: 'badge_2',
        title: 'بطل التحدي الأسبوعي',
        description: 'أكملت ادخار أسبوع كامل بنجاح',
        unlocked: false,
        icon: 'Calendar',
      },
      {
        id: 'badge_3',
        title: 'صائد العملات',
        description: 'ادخرت ولونت 5 عملات معدنية على الأقل',
        unlocked: false,
        icon: 'Coins',
      },
      {
        id: 'badge_4',
        title: 'المشتري الذكي',
        description: 'أجبت عن أسئلة الشراء الذكي وميزت بين الحاجة والرغبة',
        unlocked: false,
        icon: 'Search',
      },
      {
        id: 'badge_5',
        title: 'حارس الخزنة',
        description: 'أغلقت نصف الخزنة بمدخراتك (أو وصلت لـ 50%)',
        unlocked: false,
        icon: 'Lock',
      },
      {
        id: 'badge_6',
        title: 'قاهر المستحيل',
        description: 'حققت هدفك المالي بالكامل بنسبة 100%!',
        unlocked: false,
        icon: 'Trophy',
      },
    ],
    fiveSlots: Array.from({ length: 5 }, (_, i) => ({
      id: i + 1,
      amount: 0,
      completed: false,
    })),
    speedChallenge: {
      targetAmount: 500,
      timeframe: 'أسبوعين',
      currentProgress: 0,
    },
    rewards: [
      { id: 'first_10', title: 'مكافأتي الأولى (عند الوصول لـ 10%)', reward: '', completed: false },
      { id: 'mid_50', title: 'مكافأة منتصف الطريق (عند الوصول لـ 50%)', reward: '', completed: false },
      { id: 'final_100', title: 'مكافأة الإنجاز النهائي (عند الوصول لـ 100%)', reward: '', completed: false },
    ],
    learnedThings: ['', '', ''],
    changedThings: '',
    nextGoal: '',
    customGoals: {
      photoUrl: '',
      goalDescription: '',
      safeGoalAmount: 0,
      keyGoalPercentage: 0,
    },
  };
};
