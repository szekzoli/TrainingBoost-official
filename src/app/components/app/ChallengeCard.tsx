// A havi kihívás állása a kezdőlapon.
import { Medal, Target } from 'lucide-react';
import type { PlanData, WorkoutLog } from '../../../lib/app-api';
import { ShareButton } from './ShareButton';
import { buildChallengeCard, challengeState } from './challenge';

export function ChallengeCard({ plan, logs }: { plan: PlanData; logs: WorkoutLog[] }) {
  const c = challengeState(plan, logs);
  if (!c) return null;
  const pct = Math.min(100, Math.round((c.done / c.goal) * 100));

  return (
    <section
      className={`rounded-[14px] border p-4 ${c.reached ? 'border-app-teal bg-app-mint' : 'border-app-line'}`}
      aria-label={c.title}
    >
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="flex items-center gap-1.5 font-semibold">
          {c.reached ? <Medal className="size-4 text-app-teal" /> : <Target className="size-4 text-app-teal" />}
          {c.title}
        </span>
        <span className="shrink-0 text-app-navy/70">
          {c.done} / {c.goal} edzés
        </span>
      </div>
      <div
        className="mt-3 h-1.5 w-full bg-app-navy/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={c.goal}
        aria-valuenow={Math.min(c.done, c.goal)}
      >
        <div className="h-full bg-app-teal transition-all" style={{ width: `${pct}%` }} />
      </div>
      {c.reached ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-app-ink">Megvan, teljesítetted! Szép munka.</p>
          <ShareButton
            label="Megosztom"
            filename="trainingboost-kihivas.png"
            makeCard={() => buildChallengeCard(c)}
          />
        </div>
      ) : (
        <p className="mt-2 text-xs text-app-navy/60">
          {c.goal} edzés ebben a hónapban. Még {c.missing} kell, {c.daysLeft} nap van hátra.
        </p>
      )}
    </section>
  );
}
