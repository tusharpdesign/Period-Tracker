
import { addDays, differenceInDays, format } from 'date-fns';
import { DayLog, UserSettings } from '../types';

// Helper to replace startOfDay if date-fns version is incompatible
const getStartOfDay = (date: Date | string) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

export const getCycleDay = (lastStart: string, cycleLength: number) => {
  const last = getStartOfDay(lastStart);
  const today = getStartOfDay(new Date());
  const diff = differenceInDays(today, last);
  return (diff % cycleLength) + 1;
};

export const predictNextPeriod = (lastStart: string, cycleLength: number) => {
  const last = new Date(lastStart);
  return addDays(last, cycleLength);
};

export const getCyclePhase = (day: number, cycleLength: number) => {
  if (day <= 5) return 'Menstrual';
  if (day <= 13) return 'Follicular';
  if (day <= 16) return 'Ovulation';
  return 'Luteal';
};

export const getPhaseColor = (phase: string) => {
  switch (phase) {
    case 'Menstrual': return 'bg-rose-500';
    case 'Follicular': return 'bg-emerald-400';
    case 'Ovulation': return 'bg-indigo-500';
    case 'Luteal': return 'bg-amber-400';
    default: return 'bg-slate-300';
  }
};

export const isDateInPeriod = (date: Date, lastStart: string, cycleLength: number, periodLength: number) => {
  const start = new Date(lastStart);
  const diff = differenceInDays(getStartOfDay(date), getStartOfDay(start));
  const cyclePosition = ((diff % cycleLength) + cycleLength) % cycleLength;
  return cyclePosition < periodLength;
};

export const isDateInOvulation = (date: Date, lastStart: string, cycleLength: number) => {
  const start = new Date(lastStart);
  const diff = differenceInDays(getStartOfDay(date), getStartOfDay(start));
  const cyclePosition = ((diff % cycleLength) + cycleLength) % cycleLength;
  // Ovulation usually occurs 14 days before the next period
  const ovulationDay = cycleLength - 14;
  return cyclePosition >= ovulationDay - 1 && cyclePosition <= ovulationDay + 1;
};
