// Nyilvános mintaterv (/app/t/minta): ugyanaz az app, de szerver nélkül. Minden látogató a saját telefonján
// kap külön példányt: a napló csak a böngésző localStorage-ába kerül, a Supabase-be semmi nem megy.
// Az rpc() (app-api.ts) a DEMO_CODE kódot ide irányítja; a válaszok ugyanolyanok, mint a szerveré.
import type { BodyWeight, WorkoutLog } from './app-api';
import { DEMO_PLAN } from './demo-plan';

export const DEMO_CODE = 'minta';
/** A belépő link (a weboldal gombja és a kezdőképernyő-ikon is ezt nyitja). */
export const DEMO_PATH = `/app/t/${DEMO_CODE}`;

const DATA_KEY = 'tb_demo_v1';
/** Ezen a lapon a minta van nyitva. Lapfüggő, így a valódi ügyfél saját kódját nem írja felül. */
const TAB_KEY = 'tb_demo_open';

type DemoData = { logs: WorkoutLog[]; weights: BodyWeight[] };
let memory: DemoData | null = null;

function load(): DemoData {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (raw) return JSON.parse(raw) as DemoData;
  } catch {
    /* tiltott tároló vagy sérült adat: a memóriában dolgozunk */
  }
  return memory ?? { logs: [], weights: [] };
}

function save(d: DemoData) {
  memory = d;
  try {
    localStorage.setItem(DATA_KEY, JSON.stringify(d));
  } catch {
    /* privát mód: a lap bezárásáig él */
  }
}

export function openDemoTab() {
  try {
    sessionStorage.setItem(TAB_KEY, '1');
  } catch {
    /* nincs teendő */
  }
}

export function closeDemoTab() {
  try {
    sessionStorage.removeItem(TAB_KEY);
  } catch {
    /* nincs teendő */
  }
}

export function isDemoTab(): boolean {
  try {
    return sessionStorage.getItem(TAB_KEY) === '1';
  } catch {
    return false;
  }
}

/** Van-e ezen a telefonon elkezdett mintanapló. */
export function hasDemoData(): boolean {
  return load().logs.length > 0;
}

const attemptOf = (l: WorkoutLog) => l.attempt ?? 1;

const budapestDay = (iso: string) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Budapest' }).format(new Date(iso));

/** A nap legutóbbi alkalma; ha nincs, létrehozza az elsőt. */
function dayLog(d: DemoData, dayId: string): WorkoutLog {
  const all = d.logs.filter((l) => l.plan_day_id === dayId).sort((a, b) => attemptOf(b) - attemptOf(a));
  if (all[0]) return all[0];
  const log: WorkoutLog = {
    plan_day_id: dayId,
    attempt: 1,
    started_at: null,
    completed_at: null,
    performed_on: null,
    rating: null,
    note: null,
    created_at: new Date().toISOString(),
    sets: [],
  };
  d.logs.push(log);
  return log;
}

const isEmpty = (l: WorkoutLog) =>
  !l.started_at && !l.completed_at && !l.rating && !l.note?.trim() && !l.sets.some((s) => s.weight_kg !== null || s.reps !== null);

/** A szerver app_* függvényeinek helyi megfelelője. */
export function demoRpc(fn: string, a: Record<string, unknown>): unknown {
  if (fn === 'app_get_plan') return DEMO_PLAN;
  if (fn === 'app_give_consent') return null;

  const d = load();
  const dayId = a.p_plan_day_id as string;
  switch (fn) {
    case 'app_get_logs':
      return d.logs;
    case 'app_get_weights':
      return d.weights;
    case 'app_log_weight': {
      const measured_on = a.p_date as string;
      const weight_kg = a.p_weight as number | null;
      d.weights = d.weights.filter((w) => w.measured_on !== measured_on);
      if (weight_kg !== null) d.weights.push({ measured_on, weight_kg });
      d.weights.sort((x, y) => x.measured_on.localeCompare(y.measured_on));
      save(d);
      return { measured_on, weight_kg };
    }
    case 'app_log_set': {
      const rowId = a.p_day_exercise_id as string;
      const day = DEMO_PLAN.days.find((x) => x.exercises.some((e) => e.id === rowId));
      if (!day) throw new Error('not_in_plan');
      const log = dayLog(d, day.id);
      const set = {
        day_exercise_id: rowId,
        set_number: a.p_set_number as number,
        weight_kg: a.p_weight as number | null,
        reps: a.p_reps as number | null,
        note: (a.p_note as string | null) ?? null,
        heart_rate: (a.p_heart_rate as number | null) ?? null,
        logged_at: new Date().toISOString(),
      };
      log.sets = [...log.sets.filter((s) => !(s.day_exercise_id === rowId && s.set_number === set.set_number)), set];
      save(d);
      return { plan_day_id: day.id, ...set };
    }
    case 'app_start_workout': {
      const log = dayLog(d, dayId);
      log.started_at = a.p_at as string | null;
      save(d);
      return { plan_day_id: dayId, started_at: log.started_at };
    }
    case 'app_complete_day': {
      const log = dayLog(d, dayId);
      const at = (a.p_at as string | null) ?? new Date().toISOString();
      log.completed_at = at;
      log.note = a.p_note as string | null;
      log.performed_on = log.performed_on ?? budapestDay(at);
      save(d);
      return { ...log };
    }
    case 'app_set_workout_date': {
      const log = dayLog(d, dayId);
      log.performed_on = a.p_date as string | null;
      save(d);
      return { plan_day_id: dayId, performed_on: log.performed_on };
    }
    case 'app_rate_workout': {
      const log = dayLog(d, dayId);
      log.rating = a.p_rating as number | null;
      save(d);
      return { plan_day_id: dayId, rating: log.rating };
    }
    case 'app_repeat_day': {
      let log = dayLog(d, dayId);
      if (!isEmpty(log)) {
        const attempt = attemptOf(log) + 1;
        log = { ...log, attempt, started_at: null, completed_at: null, performed_on: null, rating: null, note: null, created_at: new Date().toISOString(), sets: [] };
        d.logs.push(log);
      }
      save(d);
      return { plan_day_id: dayId, attempt: attemptOf(log), created_at: log.created_at };
    }
    case 'app_delete_workout': {
      const log = dayLog(d, dayId);
      d.logs = d.logs.filter((l) => l !== log);
      save(d);
      return { plan_day_id: dayId, deleted: true };
    }
    case 'app_delete_my_data':
      memory = null;
      try {
        localStorage.removeItem(DATA_KEY);
      } catch {
        /* nincs teendő */
      }
      return null;
    default:
      throw new Error(`ismeretlen minta-függvény: ${fn}`);
  }
}
