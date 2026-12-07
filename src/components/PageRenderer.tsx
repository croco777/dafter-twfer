import React from 'react';
import { BookletState } from '../types';
import { SectionIntro } from './pages/SectionIntro';
import { SectionGoal } from './pages/SectionGoal';
import { SectionChallenges } from './pages/SectionChallenges';
import { SectionExpenses } from './pages/SectionExpenses';
import { SectionCelebrations } from './pages/SectionCelebrations';
import { SectionFollowUp } from './pages/SectionFollowUp';
import { SectionFun } from './pages/SectionFun';
import { SectionRewards } from './pages/SectionRewards';

interface PageRendererProps {
  pageIndex: number;
  state: BookletState;
  updateState: (state: BookletState) => void;
  onAddTransaction: (amount: number, note: string) => void;
  onRemoveTransaction: (note: string) => void;
  totalSaved: number;
}

export const PageRenderer: React.FC<PageRendererProps> = ({
  pageIndex,
  state,
  updateState,
  onAddTransaction,
  onRemoveTransaction,
  totalSaved,
}) => {
  if (pageIndex >= 1 && pageIndex <= 5) {
    return (
      <SectionIntro
        pageIndex={pageIndex}
        state={state}
        updateState={updateState}
        onAddTransaction={onAddTransaction}
        onRemoveTransaction={onRemoveTransaction}
        totalSaved={totalSaved}
      />
    );
  }

  if (pageIndex >= 6 && pageIndex <= 10) {
    return (
      <SectionGoal
        pageIndex={pageIndex}
        state={state}
        updateState={updateState}
        onAddTransaction={onAddTransaction}
        onRemoveTransaction={onRemoveTransaction}
        totalSaved={totalSaved}
      />
    );
  }

  if (pageIndex >= 11 && pageIndex <= 20) {
    return (
      <SectionChallenges
        pageIndex={pageIndex}
        state={state}
        updateState={updateState}
        onAddTransaction={onAddTransaction}
        onRemoveTransaction={onRemoveTransaction}
        totalSaved={totalSaved}
      />
    );
  }

  if (pageIndex >= 21 && pageIndex <= 25) {
    return (
      <SectionExpenses
        pageIndex={pageIndex}
        state={state}
        updateState={updateState}
        onAddTransaction={onAddTransaction}
        onRemoveTransaction={onRemoveTransaction}
        totalSaved={totalSaved}
      />
    );
  }

  if (pageIndex >= 26 && pageIndex <= 31) {
    return (
      <SectionCelebrations
        pageIndex={pageIndex}
        state={state}
        updateState={updateState}
        onAddTransaction={onAddTransaction}
        onRemoveTransaction={onRemoveTransaction}
        totalSaved={totalSaved}
      />
    );
  }

  if (pageIndex >= 32 && pageIndex <= 37) {
    return (
      <SectionFollowUp
        pageIndex={pageIndex}
        state={state}
        updateState={updateState}
        onAddTransaction={onAddTransaction}
        onRemoveTransaction={onRemoveTransaction}
        totalSaved={totalSaved}
      />
    );
  }

  if (pageIndex >= 38 && pageIndex <= 42) {
    return (
      <SectionFun
        pageIndex={pageIndex}
        state={state}
        updateState={updateState}
        onAddTransaction={onAddTransaction}
        onRemoveTransaction={onRemoveTransaction}
        totalSaved={totalSaved}
      />
    );
  }

  if (pageIndex >= 43 && pageIndex <= 50) {
    return (
      <SectionRewards
        pageIndex={pageIndex}
        state={state}
        updateState={updateState}
        onAddTransaction={onAddTransaction}
        onRemoveTransaction={onRemoveTransaction}
        totalSaved={totalSaved}
      />
    );
  }

  return <div className="p-6 text-center text-red-500 font-bold">الصفحة غير صالحة</div>;
};
