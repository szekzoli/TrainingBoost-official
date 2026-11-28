-- Sablon: Core Boost – 2 hetes kóstoló (otthoni core program, eszköz nélkül; heti 3 edzés, 10–15 perc)
-- Futtatás: Supabase SQL Editor -> New query -> beillesztés -> Run. Előfeltétel: 005-kovetes.sql és 007-gyakorlattar.sql.
-- Újrafuttatható: ha a sablon (slug: core-boost-kostolo) már létezik, nem csinál semmit.
-- Utána az adminban: Ügyfelek -> Új ügyfél -> Sablonból -> „Core Boost – 2 hetes kóstoló”.
-- Felépítés: 1. hét 2 kör, 2. hét 3 kör, kicsit több ismétléssel / idővel. A körben a pihenő a kör végén van.

-- 1) Gyakorlatok a gyakorlattárba (ami már megvan ugyanazzal a névvel, azt nem bántja)
insert into exercises (name, category, muscle_group, equipment, technique_note) values
  ('Hasi légzés háton fekve', 'Bemelegítés / mobilitás', 'Has / core', 'Saját testsúly',
     'Háton fekve, talpak a talajon. Orron be a hasba és a bordák oldalába, lassan szájon ki; kilégzésnél a bordák lefelé, a has körben megfeszül.'),
  ('Bird dog', 'Core', 'Has / core', 'Saját testsúly',
     'Négykézláb. Ellentétes kar és láb nyújt, a csípő nem billen ki, a derék nem homorít. Lassan, kint 1–2 mp megtartás.'),
  ('Térdelő side plank', 'Core', 'Has / core', 'Saját testsúly',
     'Oldalt, alkaron és térden. A könyök a váll alatt, a csípő elöl és fent, a test a térdtől a fejig egy vonal.'),
  ('Dead bug', 'Core', 'Has / core', 'Saját testsúly',
     'Háton fekve, a derék végig a talajon. Kilégzésre nyújt az ellentétes kar és láb. Ha a derék elemelkedik, csak a láb nyújtson.'),
  ('Plank', 'Core', 'Has / core', 'Saját testsúly',
     'Alkartámasz. Farizom és has feszes, a csípő nem lóg be és nem áll fel. Könnyítés: térdelve vagy padra támaszkodva.'),
  ('Csípőemelés talajon', 'Bemelegítés / mobilitás', 'Farizom', 'Saját testsúly',
     'A farizom emel, nem a derék. Fent 2 mp megtartás, a bordák nem nyílnak ki.'),
  ('Csípőemelés megtartás + lépegetés', 'Bemelegítés / mobilitás', 'Farizom', 'Saját testsúly', null),
  ('Side plank clamshell', 'Core', 'Farizom', 'Saját testsúly', null),
  ('Macska–teve', 'Bemelegítés / mobilitás', 'Has / core', 'Saját testsúly', null),
  ('Csípőnyitó mobilizálás (90/90)', 'Bemelegítés / mobilitás', 'Farizom', 'Saját testsúly', null)
on conflict ((lower(name))) do nothing;

-- 2) A sablon
do $$
declare
  v_plan uuid;
  v_day uuid;
  w int;
  n int;
begin
  if exists (select 1 from plans where slug = 'core-boost-kostolo') then
    raise notice 'A sablon már létezik, nincs teendő.';
    return;
  end if;

  insert into plans (slug, title, description, is_template)
  values ('core-boost-kostolo', 'Core Boost – 2 hetes kóstoló',
          'Otthoni törzserősítő program eszköz nélkül. Heti 3 edzés, alkalmanként 10–15 perc. Minden edzésen szerepel a törzstartás, a csavarodás elleni és az oldalsó tartás, valamint a csípő. A sorozat addig tart, amíg a mozdulat szép. Ha valami fáj, hagyd ki, és jelezd.',
          true)
  returning id into v_plan;

  for w in 1..2 loop
    -- 1. nap: Törzstartás + csípő
    insert into plan_days (plan_id, week, day, title)
    values (v_plan, w, 1, 'Törzstartás + csípő') returning id into v_day;

    insert into day_exercises (plan_day_id, exercise_id, position, section, group_label, sets, reps, resistance, rest_seconds, note)
    select v_day, e.id, x.pos, x.section, x.grp, x.sets, x.reps, null, x.rest, x.note
    from (values
      (1, 'Bemelegítés', null, 'Macska–teve',             1, '8',                                     null::int, null),
      (2, 'Bemelegítés', null, 'Hasi légzés háton fekve', 1, '5 lassú légvétel',                      null, null),
      (3, 'Kör',         'A',  'Dead bug',                case when w = 1 then 2 else 3 end, case when w = 1 then '6-6' else '8-8' end, 30, 'Körben végezd, a pihenő a kör végén van.'),
      (4, 'Kör',         'A',  'Csípőemelés talajon',     case when w = 1 then 2 else 3 end, case when w = 1 then '12' else '15' end,   30, null),
      (5, 'Kör',         'A',  'Plank',                   case when w = 1 then 2 else 3 end, case when w = 1 then '20 mp' else '30 mp' end, 30, null),
      (6, 'Kör',         'A',  'Bird dog',                case when w = 1 then 2 else 3 end, case when w = 1 then '6-6' else '8-8' end, 30, null)
    ) as x(pos, section, grp, name, sets, reps, rest, note)
    join exercises e on lower(e.name) = lower(x.name);
    get diagnostics n = row_count;
    if n <> 6 then raise exception '%. hét 1. nap: csak % gyakorlatot talált a 6-ból.', w, n; end if;

    -- 2. nap: Oldalsó tartás + csavarodás
    insert into plan_days (plan_id, week, day, title)
    values (v_plan, w, 2, 'Oldalsó tartás + csavarodás') returning id into v_day;

    insert into day_exercises (plan_day_id, exercise_id, position, section, group_label, sets, reps, resistance, rest_seconds, note)
    select v_day, e.id, x.pos, x.section, x.grp, x.sets, x.reps, null, x.rest, x.note
    from (values
      (1, 'Bemelegítés', null, 'Macska–teve',                    1, '8',                    null::int, null),
      (2, 'Bemelegítés', null, 'Csípőnyitó mobilizálás (90/90)', 1, '5-5',                  null, null),
      (3, 'Kör',         'A',  'Térdelő side plank',             case when w = 1 then 2 else 3 end, case when w = 1 then '15-15 mp' else '20-20 mp' end, 30, 'Körben végezd, a pihenő a kör végén van.'),
      (4, 'Kör',         'A',  'Bird dog',                       case when w = 1 then 2 else 3 end, case when w = 1 then '6-6' else '8-8' end,   30, 'Kint 2 mp megtartás.'),
      (5, 'Kör',         'A',  'Side plank clamshell',           case when w = 1 then 2 else 3 end, case when w = 1 then '8-8' else '10-10' end, 30, 'Könnyítés: oldalfekvésben, plank nélkül.'),
      (6, 'Kör',         'A',  'Dead bug',                       case when w = 1 then 2 else 3 end, case when w = 1 then '6-6' else '8-8' end,   30, null)
    ) as x(pos, section, grp, name, sets, reps, rest, note)
    join exercises e on lower(e.name) = lower(x.name);
    get diagnostics n = row_count;
    if n <> 6 then raise exception '%. hét 2. nap: csak % gyakorlatot talált a 6-ból.', w, n; end if;

    -- 3. nap: Teljes kör (ez a weboldalon lévő „Core alapok” rutin)
    insert into plan_days (plan_id, week, day, title)
    values (v_plan, w, 3, 'Teljes kör') returning id into v_day;

    insert into day_exercises (plan_day_id, exercise_id, position, section, group_label, sets, reps, resistance, rest_seconds, note)
    select v_day, e.id, x.pos, x.section, x.grp, x.sets, x.reps, null, x.rest, x.note
    from (values
      (1, 'Bemelegítés', null, 'Macska–teve',                       1, '8',                 null::int, null),
      (2, 'Bemelegítés', null, 'Hasi légzés háton fekve',           1, '5 lassú légvétel',  null, null),
      (3, 'Kör',         'A',  'Dead bug',                          case when w = 1 then 2 else 3 end, case when w = 1 then '6-6' else '8-8' end, 30, 'Körben végezd, a pihenő a kör végén van.'),
      (4, 'Kör',         'A',  'Bird dog',                          case when w = 1 then 2 else 3 end, case when w = 1 then '6-6' else '8-8' end, 30, null),
      (5, 'Kör',         'A',  'Térdelő side plank',                case when w = 1 then 2 else 3 end, case when w = 1 then '15-15 mp' else '20-20 mp' end, 30, null),
      (6, 'Kör',         'A',  'Csípőemelés megtartás + lépegetés', case when w = 1 then 2 else 3 end, case when w = 1 then '20 mp' else '30 mp' end, 30, null),
      (7, 'Kör',         'A',  'Plank',                             case when w = 1 then 2 else 3 end, case when w = 1 then '20 mp' else '30 mp' end, 30, null)
    ) as x(pos, section, grp, name, sets, reps, rest, note)
    join exercises e on lower(e.name) = lower(x.name);
    get diagnostics n = row_count;
    if n <> 7 then raise exception '%. hét 3. nap: csak % gyakorlatot talált a 7-ből.', w, n; end if;
  end loop;

  raise notice 'Kész: Core Boost – 2 hetes kóstoló (2 hét, heti 3 nap).';
end;
$$;
