import React, { useState } from 'react';
import { BookletState, ExpenseItem, AvoidableExpense, ShoppingListItem } from '../../types';
import { playCoinDropSound } from '../../utils/audio';

interface PageProps {
  state: BookletState;
  updateState: (state: BookletState) => void;
  onAddTransaction: (amount: number, note: string) => void;
  onRemoveTransaction: (note: string) => void;
  totalSaved: number;
}

export const SectionExpenses: React.FC<PageProps & { pageIndex: number }> = ({
  pageIndex,
  state,
  updateState,
}) => {
  // Local state for adding table rows easily
  const [newExpenseName, setNewExpenseName] = useState('');
  const [newExpenseAmount, setNewExpenseAmount] = useState('');
  const [newExpenseNecessary, setNewExpenseNecessary] = useState<'نعم' | 'لا' | 'جزئياً'>('نعم');

  const [newShoppingName, setNewShoppingName] = useState('');
  const [newShoppingPrice, setNewShoppingPrice] = useState('');
  const [newShoppingStatus, setNewShoppingStatus] = useState<'ضروري' | 'يمكن تأجيله'>('ضروري');

  // Add an expense row
  const handleAddExpense = () => {
    if (!newExpenseName || !newExpenseAmount) return;
    const updated = { ...state };
    const newItem: ExpenseItem = {
      id: Math.random().toString(),
      item: newExpenseName,
      amount: Number(newExpenseAmount),
      necessary: newExpenseNecessary,
    };
    updated.expenses = [...updated.expenses, newItem];
    updateState(updated);
    setNewExpenseName('');
    setNewExpenseAmount('');
  };

  // Remove an expense row
  const handleRemoveExpense = (id: string) => {
    const updated = { ...state };
    updated.expenses = updated.expenses.filter((e) => e.id !== id);
    updateState(updated);
  };

  // Add a shopping list item
  const handleAddShoppingItem = () => {
    if (!newShoppingName || !newShoppingPrice) return;
    const updated = { ...state };
    const newItem: ShoppingListItem = {
      id: Math.random().toString(),
      product: newShoppingName,
      price: Number(newShoppingPrice),
      status: newShoppingStatus,
    };
    updated.shoppingList = [...updated.shoppingList, newItem];
    updateState(updated);
    setNewShoppingName('');
    setNewShoppingPrice('');
  };

  // Remove a shopping list item
  const handleRemoveShoppingItem = (id: string) => {
    const updated = { ...state };
    updated.shoppingList = updated.shoppingList.filter((item) => item.id !== id);
    updateState(updated);
  };

  // Calculate sum of avoidable expenses saved
  const totalAvoidableSaved = state.avoidableExpenses.reduce((acc, curr) => acc + curr.savedAmount, 0);

  // Toggle no extra spend days
  const handleToggleNoSpendDay = (dayIndex: number) => {
    const updated = { ...state };
    const isCompleted = !updated.noExtraSpendWeek[dayIndex];
    updated.noExtraSpendWeek[dayIndex] = isCompleted;
    updateState(updated);
    if (isCompleted) {
      playCoinDropSound();
    }
  };

  switch (pageIndex) {
    case 21: // أين يذهب مالي؟
      const totalExpenses = state.expenses.reduce((acc, curr) => acc + curr.amount, 0);
      const unnecessaryExpenses = state.expenses
        .filter((e) => e.necessary === 'لا')
        .reduce((acc, curr) => acc + curr.amount, 0);

      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">أين يذهب مالي؟</h2>
            <p className="text-xs text-amber-700 font-bold">سجل مصاريفك اليومية، وحدد ما يمكن الاستغناء عنه لتوفيره</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            {/* Table wrapper */}
            <div className="overflow-y-auto max-h-[160px] border border-amber-100 rounded-lg bg-white shadow-inner p-1">
              <table className="w-full text-[11px] border-collapse text-right">
                <thead>
                  <tr className="bg-amber-50 text-[#064e3b] border-b border-amber-200">
                    <th className="p-2 font-bold">البند</th>
                    <th className="p-2 font-bold">المبلغ (ج.م)</th>
                    <th className="p-2 font-bold text-center">هل ضروري؟</th>
                    <th className="p-2 font-bold text-center">حذف</th>
                  </tr>
                </thead>
                <tbody>
                  {state.expenses.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center text-gray-400 py-6 italic text-[10px]">
                        لا توجد مصروفات مسجلة حالياً. استخدم النموذج بالأسفل للإضافة.
                      </td>
                    </tr>
                  ) : (
                    state.expenses.map((e) => (
                      <tr key={e.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-2 font-medium text-gray-800">{e.item}</td>
                        <td className="p-2 font-extrabold text-[#064e3b]">{e.amount}</td>
                        <td className="p-2 text-center">
                          <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                            e.necessary === 'نعم' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : e.necessary === 'لا' 
                                ? 'bg-red-100 text-red-800' 
                                : 'bg-amber-100 text-amber-800'
                          }`}>
                            {e.necessary}
                          </span>
                        </td>
                        <td className="p-2 text-center">
                          <button onClick={() => handleRemoveExpense(e.id)} className="text-red-500 hover:text-red-700 font-bold">
                            ✕
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Form to add item */}
            <div className="bg-white p-2.5 rounded-xl border border-amber-100 space-y-2 mt-2">
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={newExpenseName}
                  onChange={(e) => setNewExpenseName(e.target.value)}
                  placeholder="اسم البند"
                  className="p-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] focus:outline-none"
                />
                <input
                  type="number"
                  value={newExpenseAmount}
                  onChange={(e) => setNewExpenseAmount(e.target.value)}
                  placeholder="المبلغ ج.م"
                  className="p-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] focus:outline-none font-bold"
                />
                <select
                  value={newExpenseNecessary}
                  onChange={(e: any) => setNewExpenseNecessary(e.target.value)}
                  className="p-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] focus:outline-none font-bold text-gray-700"
                >
                  <option value="نعم">ضروري (نعم)</option>
                  <option value="لا">كماليات (لا)</option>
                  <option value="جزئياً">محتمل (جزئياً)</option>
                </select>
              </div>
              <button
                onClick={handleAddExpense}
                className="w-full bg-[#064e3b] hover:bg-[#045f43] text-white font-bold py-1 px-4 rounded text-xs transition-all"
              >
                + إضافة البند المصروف
              </button>
            </div>

            {/* Mini Summary */}
            <div className="grid grid-cols-2 gap-3 mt-2 text-center text-xs bg-amber-50/50 p-2 rounded-lg border border-amber-100">
              <div>
                <span className="text-gray-400 block text-[9px] font-bold">إجمالي المصروفات</span>
                <span className="font-extrabold text-[#064e3b]">{totalExpenses} ج.م</span>
              </div>
              <div>
                <span className="text-red-500 block text-[9px] font-bold">يمكن الاستغناء عنه (لا)</span>
                <span className="font-extrabold text-red-600">{unnecessaryExpenses} ج.م</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 22: // مصروفات أستطيع الاستغناء عنها
      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">مصروفات بديلة</h2>
            <p className="text-xs text-amber-700 font-bold">استبدل العادات الاستهلاكية المكلفة ببدائل ذكية واقتصادية</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div className="space-y-3 overflow-y-auto max-h-[240px] pr-1">
              {state.avoidableExpenses.map((ae, i) => (
                <div key={ae.id} className="bg-white p-3 rounded-xl border border-amber-100 shadow-sm space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-red-600">🔴 البند المسرف:</span>
                    <span className="text-emerald-700">🟢 البديل المقترح:</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-[11px] text-gray-700">
                    <input
                      type="text"
                      value={ae.item}
                      onChange={(e) => {
                        const updated = { ...state };
                        updated.avoidableExpenses[i].item = e.target.value;
                        updateState(updated);
                      }}
                      className="p-1 bg-gray-50 border border-gray-100 rounded focus:outline-none text-red-800"
                    />
                    <input
                      type="text"
                      value={ae.alternative}
                      onChange={(e) => {
                        const updated = { ...state };
                        updated.avoidableExpenses[i].alternative = e.target.value;
                        updateState(updated);
                      }}
                      className="p-1 bg-gray-50 border border-gray-100 rounded focus:outline-none text-emerald-800"
                    />
                  </div>
                  <div className="flex justify-between items-center text-[10px] bg-amber-50/50 p-1 px-2.5 rounded border border-amber-100">
                    <span className="text-gray-500">التوفير الشهري المقدر:</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        value={ae.savedAmount || ''}
                        onChange={(e) => {
                          const updated = { ...state };
                          updated.avoidableExpenses[i].savedAmount = Number(e.target.value);
                          updateState(updated);
                        }}
                        className="w-16 p-0.5 bg-white border border-amber-200 rounded text-center font-bold text-amber-700"
                      />
                      <span>ج.م</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Total display of avoided leaks */}
            <div className="bg-[#064e3b] text-white p-2.5 rounded-xl text-center text-xs mt-2 flex justify-between items-center px-4">
              <span className="font-bold">إجمالي وفر بدائل المصروفات:</span>
              <span className="text-amber-400 font-extrabold text-sm">{totalAvoidableSaved} ج.م شهرياً!</span>
            </div>
          </div>
        </div>
      );

    case 23: // أسبوع بدون مصروف زائد
      const weeklyNoSpendCount = state.noExtraSpendWeek.filter(Boolean).length;
      const weekdaysList = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];

      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-5">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">أسبوع بلا هدر مالي</h2>
            <p className="text-xs text-amber-700 font-bold">تحدي غلق الصنبور: امنح نفسك نجمة ذهبية لكل يوم تنجح فيه بامتياز</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div className="grid grid-cols-7 gap-2.5 my-4">
              {weekdaysList.map((day, idx) => {
                const checked = state.noExtraSpendWeek[idx];
                return (
                  <button
                    key={day}
                    onClick={() => handleToggleNoSpendDay(idx)}
                    className={`p-2.5 rounded-xl border flex flex-col items-center justify-between gap-3 h-24 transition-all ${
                      checked
                        ? 'bg-gradient-to-b from-amber-200 to-amber-300 border-amber-400 text-amber-950 shadow-sm scale-95'
                        : 'bg-white border-amber-100 hover:border-amber-300 text-gray-500'
                    }`}
                  >
                    <span className="text-[10px] font-bold">{day}</span>
                    <span className="text-2xl">{checked ? '⭐' : '⭕'}</span>
                    <span className="text-[8px] opacity-75">{checked ? 'صمدت' : 'اضغط'}</span>
                  </button>
                );
              })}
            </div>

            <div className="bg-white p-4 rounded-xl border border-amber-200/50 shadow-sm text-center">
              <p className="text-xs text-[#064e3b] font-bold mb-1">
                نتيجة التحدي الأسبوعي: <strong className="text-amber-600 text-sm">{weeklyNoSpendCount} من ٧ أيام</strong>
              </p>
              <p className="text-[10px] text-gray-400 leading-normal">
                {weeklyNoSpendCount === 7 
                  ? '👑 رائع! لقد عشت أسبوعاً أسطورياً خالياً تماماً من الهدر المصرفي! تذكر هذا الإنجاز!'
                  : weeklyNoSpendCount >= 4 
                    ? '👍 عمل طيب! لقد منعت الهدر في أغلب أيام الأسبوع، استمر بالتركيز!'
                    : '🌱 بداية لا بأس بها! كل يوم خالٍ من المصروفات غير الضرورية هو لبنة قوية في بناء مستقبلك.'}
              </p>
            </div>
          </div>
        </div>
      );

    case 24: // تحدي الشراء الذكي
      return (
        <div className="flex flex-col h-full py-6 px-6 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">مرشحات الشراء الذكي</h2>
            <p className="text-xs text-amber-700 font-bold">٣ أسئلة صارمة أجب عنها بصدق قبل إخراج محفظتك لثوانٍ</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="flex-1 space-y-4 my-2 overflow-y-auto max-h-[310px] pr-1">
            {state.smartPurchaseAnswers.map((item, i) => (
              <div key={item.id} className="bg-white p-3 rounded-xl border border-amber-100 shadow-sm space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold flex items-center justify-center">
                    {item.id}
                  </span>
                  <p className="text-xs font-bold text-[#064e3b]">{item.question}</p>
                </div>
                <textarea
                  value={item.answer}
                  onChange={(e) => {
                    const updated = { ...state };
                    updated.smartPurchaseAnswers[i].answer = e.target.value;
                    updateState(updated);
                  }}
                  className="w-full p-2.5 bg-amber-50/20 border border-amber-100 rounded text-[11px] text-blue-900 focus:outline-none focus:ring-1 focus:ring-emerald-500 h-16 leading-relaxed font-serif"
                  placeholder="اكتب هنا إجابتك الواقعية وتأثير القرار..."
                />
              </div>
            ))}
          </div>
        </div>
      );

    case 25: // قائمة المشتريات
      const potentialSpend = state.shoppingList.reduce((acc, curr) => acc + curr.price, 0);
      const deferrableSpend = state.shoppingList
        .filter((item) => item.status === 'يمكن تأجيله')
        .reduce((acc, curr) => acc + curr.price, 0);

      return (
        <div className="flex flex-col h-full py-6 px-4 bg-[#fcfaf2] rounded-xl">
          <div className="text-center mb-4">
            <h2 className="font-display text-2xl font-bold text-[#064e3b]">قائمة المشتريات المسبقة</h2>
            <p className="text-xs text-amber-700 font-bold">خطط لمشترياتك بدقة، وميز بين الضروري الفوري والسلع المؤجلة</p>
            <div className="w-24 h-0.5 bg-amber-500 mx-auto mt-1.5" />
          </div>

          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            {/* Table layout */}
            <div className="overflow-y-auto max-h-[160px] border border-amber-100 rounded-lg bg-white p-1">
              <table className="w-full text-[11px] border-collapse text-right">
                <thead>
                  <tr className="bg-amber-50 text-[#064e3b] border-b border-amber-200">
                    <th className="p-2 font-bold">المنتج / السلعة</th>
                    <th className="p-2 font-bold">السعر المقدر</th>
                    <th className="p-2 font-bold text-center">أولوية الشراء</th>
                    <th className="p-2 font-bold text-center">حذف</th>
                  </tr>
                </thead>
                <tbody>
                  {state.shoppingList.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center text-gray-400 py-6 italic text-[10px]">
                        القائمة فارغة حالياً. أضف منتجاتك المخطط لشرائها أدناه.
                      </td>
                    </tr>
                  ) : (
                    state.shoppingList.map((item) => (
                      <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-2 font-medium text-gray-800">{item.product}</td>
                        <td className="p-2 font-extrabold text-[#064e3b]">{item.price} ج.م</td>
                        <td className="p-2 text-center">
                          <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                            item.status === 'ضروري' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="p-2 text-center">
                          <button onClick={() => handleRemoveShoppingItem(item.id)} className="text-red-500 hover:text-red-700 font-bold">
                            ✕
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Input Row */}
            <div className="bg-white p-2.5 rounded-xl border border-amber-100 space-y-2 mt-2">
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={newShoppingName}
                  onChange={(e) => setNewShoppingName(e.target.value)}
                  placeholder="اسم المنتج"
                  className="p-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] focus:outline-none"
                />
                <input
                  type="number"
                  value={newShoppingPrice}
                  onChange={(e) => setNewShoppingPrice(e.target.value)}
                  placeholder="السعر ج.م"
                  className="p-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] focus:outline-none font-bold"
                />
                <select
                  value={newShoppingStatus}
                  onChange={(e: any) => setNewShoppingStatus(e.target.value)}
                  className="p-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] focus:outline-none font-bold text-gray-700"
                >
                  <option value="ضروري">ضروري فوري</option>
                  <option value="يمكن تأجيله">يمكن تأجيله</option>
                </select>
              </div>
              <button
                onClick={handleAddShoppingItem}
                className="w-full bg-[#064e3b] hover:bg-[#045f43] text-white font-bold py-1 px-4 rounded text-xs transition-all"
              >
                + إضافة إلى القائمة الذكية
              </button>
            </div>

            {/* Summaries */}
            <div className="grid grid-cols-2 gap-3 mt-2 text-center text-xs bg-amber-50/50 p-2 rounded-lg border border-amber-100">
              <div>
                <span className="text-gray-400 block text-[9px] font-bold">القيمة التقديرية الكلية</span>
                <span className="font-extrabold text-[#064e3b]">{potentialSpend} ج.م</span>
              </div>
              <div>
                <span className="text-emerald-700 block text-[9px] font-bold">توفير بتأجيل غير الضروري</span>
                <span className="font-extrabold text-emerald-800">{deferrableSpend} ج.م</span>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return <div>الصفحة غير متوفرة</div>;
  }
};
