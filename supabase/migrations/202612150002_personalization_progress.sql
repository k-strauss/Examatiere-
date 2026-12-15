-- Examatiere : personnalisation et suivi de progression.
create table if not exists public.study_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  target_date date,
  completed boolean not null default false,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  duration_minutes integer not null check (duration_minutes between 1 and 600),
  note text not null default '' check (char_length(note) <= 300),
  studied_at timestamptz not null default now()
);

create index if not exists study_goals_user_created_idx on public.study_goals(user_id, created_at desc);
create index if not exists study_sessions_user_studied_idx on public.study_sessions(user_id, studied_at desc);
create index if not exists study_sessions_subject_idx on public.study_sessions(subject_id);

alter table public.study_goals enable row level security;
alter table public.study_sessions enable row level security;

create policy "study_goals_select_own" on public.study_goals for select to authenticated using ((select auth.uid()) = user_id);
create policy "study_goals_insert_own" on public.study_goals for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "study_goals_update_own" on public.study_goals for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "study_goals_delete_own" on public.study_goals for delete to authenticated using ((select auth.uid()) = user_id);

create policy "study_sessions_select_own" on public.study_sessions for select to authenticated using ((select auth.uid()) = user_id);
create policy "study_sessions_insert_own" on public.study_sessions for insert to authenticated with check (
  (select auth.uid()) = user_id and (subject_id is null or exists (
    select 1 from public.subjects s where s.id = subject_id and s.user_id = (select auth.uid())
  ))
);
create policy "study_sessions_delete_own" on public.study_sessions for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.study_goals, public.study_sessions from anon;
grant select, insert, update, delete on public.study_goals to authenticated;
grant select, insert, delete on public.study_sessions to authenticated;
