// Havi kihívás: „N edzés a hónapban”. A naplóból számol, szerver nélkül.
//
// ÚJ KIHÍVÁS: vegyél fel egy sort a CHALLENGES listába (hónap: ÉÉÉÉ-HH, cél: hány edzés).
// Amelyik hónaphoz nincs sor, abban a hónapban nem jelenik meg kihívás az appban.
import type { PlanData, WorkoutLog } from '../../../lib/app-api';
import { todayIso, workoutDate } from './dates';
import type { MilestoneCard } from './share-card';

export type ChallengeConfig = {
  /** ÉÉÉÉ-HH */
  month: string;
  /** Hány lezárt edzés kell a hónapban */
  goal: number;
  title: string;
};

export const CHALLENGES: ChallengeConfig[] = [
  // Egyelőre kikapcsolva. Bekapcsolás: ilyen sor, // nélkül:
  // { month: '2026-12', goal: 12, title: 'Decemberi kihívás' },
];

export type ChallengeState = ChallengeConfig & {
  done: number;
  reached: boolean;
  /** Hátralévő napok a hónapból, a mai nappal együtt */
  daysLeft: number;
  /** Hány edzés kell még */
  missing: number;
};

/** Az adott napon futó kihívás állása; null, ha arra a hónapra nincs kihívás. */
export function challengeState(plan: PlanData, logs: WorkoutLog[], today = todayIso()): ChallengeState | null {
  const month = today.slice(0, 7);
  const cfg = CHALLENGES.find((c) => c.month === month);
  if (!cfg) return null;
  const dayIds = new Set(plan.days.map((d) => d.id));
  const done = logs.filter(
    (l) => l.completed_at && dayIds.has(l.plan_day_id) && (workoutDate(l) ?? '').startsWith(month),
  ).length;
  const [y, m] = month.split('-').map(Number);
  const lastDay = new Date(y, m, 0).getDate();
  return {
    ...cfg,
    done,
    reached: done >= cfg.goal,
    daysLeft: lastDay - Number(today.slice(8, 10)) + 1,
    missing: Math.max(0, cfg.goal - done),
  };
}

/** Megosztható kép a teljesített kihívásról. */
export function buildChallengeCard(c: ChallengeState): MilestoneCard {
  const [y, m] = c.month.split('-').map(Number);
  const name = new Date(y, m - 1, 1, 12).toLocaleDateString('hu-HU', { month: 'long' });
  return {
    kind: 'milestone',
    title: `${c.title} teljesítve`,
    detail: `${c.done} edzés ${name} hónapban.`,
    icon: 'medal',
  };
}
