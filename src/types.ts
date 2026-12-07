export interface PersonalData {
  name: string;
  startDate: string;
  endDate: string;
  financialGoal: number;
  dreamReason: string;
}

export interface DaySaving {
  day: number;
  amount: number;
  completed: boolean;
}

export interface WeekSaving {
  day: string; // e.g. "السبت", "الأحد", etc.
  amount: number;
  completed: boolean;
}

export interface CoinItem {
  id: number;
  value: number;
  completed: boolean;
}

export interface SafePart {
  id: number;
  value: number;
  completed: boolean;
}

export interface KeyPart {
  id: number;
  percentage: number;
  completed: boolean;
}

export interface TargetRing {
  id: number;
  percentage: number;
  completed: boolean;
}

export interface SavingStep {
  step: number;
  amount: number;
  completed: boolean;
}

export interface ChooseAmountItem {
  id: number;
  amount: number;
  completed: boolean;
}

export interface ExpenseItem {
  id: string;
  item: string;
  amount: number;
  necessary: 'نعم' | 'لا' | 'جزئياً';
}

export interface AvoidableExpense {
  id: string;
  item: string;
  alternative: string;
  savedAmount: number;
}

export interface SmartPurchaseQuestion {
  id: number;
  question: string;
  answer: string;
}

export interface ShoppingListItem {
  id: string;
  product: string;
  price: number;
  status: 'ضروري' | 'يمكن تأجيله';
}

export interface SavingTransaction {
  id: string;
  date: string;
  amount: number;
  totalBefore: number;
  totalAfter: number;
  note: string;
}

export interface MonthlySaving {
  month: string;
  amount: number;
}

export interface BestMonthInfo {
  month: string;
  amount: number;
  reason: string;
}

export interface BiggestAchievementInfo {
  amount: number;
  date: string;
  feeling: string;
}

export interface FirstAchievementInfo {
  amount: number;
  date: string;
  note: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  icon: string;
}

export interface SurpriseWheelSlice {
  id: number;
  amount: number;
  color: string;
}

export interface FiveSlotsItem {
  id: number;
  amount: number;
  completed: boolean;
}

export interface SpeedChallengeInfo {
  targetAmount: number;
  timeframe: string;
  currentProgress: number;
}

export interface RewardItem {
  id: string;
  title: string;
  reward: string;
  completed: boolean;
}

export interface BookletState {
  personalData: PersonalData;
  daySavings30: DaySaving[];
  weekSavings7: WeekSaving[];
  coins: CoinItem[];
  safeParts: SafePart[];
  keySuccessParts: KeyPart[];
  targetRings: TargetRing[];
  tenSteps: SavingStep[];
  twentySteps: SavingStep[];
  fiftySteps: SavingStep[];
  chooseAmounts: ChooseAmountItem[];
  expenses: ExpenseItem[];
  avoidableExpenses: AvoidableExpense[];
  noExtraSpendWeek: boolean[]; // 7 days
  smartPurchaseAnswers: SmartPurchaseQuestion[];
  shoppingList: ShoppingListItem[];
  savingLog: SavingTransaction[];
  monthlySummary: MonthlySaving[];
  bestMonth: BestMonthInfo;
  biggestAchievement: BiggestAchievementInfo;
  firstAchievement: FirstAchievementInfo;
  badges: Badge[];
  fiveSlots: FiveSlotsItem[];
  speedChallenge: SpeedChallengeInfo;
  rewards: RewardItem[];
  learnedThings: string[]; // 3 things
  changedThings: string;
  nextGoal: string;
  customGoals: {
    photoUrl: string;
    goalDescription: string;
    safeGoalAmount: number;
    keyGoalPercentage: number;
  };
}
