-- Examatiere : schéma initial. À exécuter dans Supabase > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 100),
  school_level text check (school_level is null or char_length(school_level) <= 80),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 100),
  color text not null default 'blue',
  created_at timestamptz not null default now()
);
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  title text not null check (char_length(title) between 1 and 200),
  content text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Nouvelle conversation' check (char_length(title) <= 200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null check (char_length(content) between 1 and 30000),
  created_at timestamptz not null default now()
);
create table if not exists public.revision_sheets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  title text not null check (char_length(title) between 1 and 200),
  content text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete set null,
  quiz_title text not null check (char_length(quiz_title) between 1 and 200),
  score numeric(5,2) not null check (score between 0 and 100),
  total_questions integer not null check (total_questions > 0),
  completed_at timestamptz not null default now()
);

create index if not exists subjects_user_id_idx on public.subjects(user_id);
create index if not exists courses_user_id_idx on public.courses(user_id);
create index if not exists conversations_user_updated_idx on public.conversations(user_id, updated_at desc);
create index if not exists messages_conversation_created_idx on public.messages(conversation_id, created_at);
create index if not exists revision_sheets_user_id_idx on public.revision_sheets(user_id);
create index if not exists quiz_results_user_completed_idx on public.quiz_results(user_id, completed_at desc);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(left(new.raw_user_meta_data ->> 'full_name', 100), ''))
  on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles for each row execute procedure public.set_updated_at();
drop trigger if exists courses_set_updated_at on public.courses;
create trigger courses_set_updated_at before update on public.courses for each row execute procedure public.set_updated_at();
drop trigger if exists conversations_set_updated_at on public.conversations;
create trigger conversations_set_updated_at before update on public.conversations for each row execute procedure public.set_updated_at();
drop trigger if exists revision_sheets_set_updated_at on public.revision_sheets;
create trigger revision_sheets_set_updated_at before update on public.revision_sheets for each row execute procedure public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.subjects enable row level security;
alter table public.courses enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.revision_sheets enable row level security;
alter table public.quiz_results enable row level security;

-- Profils : chacun lit et modifie uniquement son profil.
create policy "profiles_select_own" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "profiles_update_own" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Matières.
create policy "subjects_select_own" on public.subjects for select to authenticated using ((select auth.uid()) = user_id);
create policy "subjects_insert_own" on public.subjects for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "subjects_update_own" on public.subjects for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "subjects_delete_own" on public.subjects for delete to authenticated using ((select auth.uid()) = user_id);

-- Cours : la matière associée doit également appartenir à l'utilisateur.
create policy "courses_select_own" on public.courses for select to authenticated using ((select auth.uid()) = user_id);
create policy "courses_insert_own" on public.courses for insert to authenticated with check (
  (select auth.uid()) = user_id and (subject_id is null or exists (
    select 1 from public.subjects s where s.id = subject_id and s.user_id = (select auth.uid())
  ))
);
create policy "courses_update_own" on public.courses for update to authenticated using ((select auth.uid()) = user_id) with check (
  (select auth.uid()) = user_id and (subject_id is null or exists (
    select 1 from public.subjects s where s.id = subject_id and s.user_id = (select auth.uid())
  ))
);
create policy "courses_delete_own" on public.courses for delete to authenticated using ((select auth.uid()) = user_id);

-- Conversations.
create policy "conversations_select_own" on public.conversations for select to authenticated using ((select auth.uid()) = user_id);
create policy "conversations_insert_own" on public.conversations for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "conversations_update_own" on public.conversations for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "conversations_delete_own" on public.conversations for delete to authenticated using ((select auth.uid()) = user_id);

-- Les messages doivent appartenir à l'utilisateur et à une conversation qui lui appartient.
create policy "messages_select_own" on public.messages for select to authenticated using (
  (select auth.uid()) = user_id and exists (
    select 1 from public.conversations c where c.id = conversation_id and c.user_id = (select auth.uid())
  )
);
create policy "messages_insert_own" on public.messages for insert to authenticated with check (
  (select auth.uid()) = user_id and exists (
    select 1 from public.conversations c where c.id = conversation_id and c.user_id = (select auth.uid())
  )
);
create policy "messages_update_own" on public.messages for update to authenticated using (
  (select auth.uid()) = user_id and exists (
    select 1 from public.conversations c where c.id = conversation_id and c.user_id = (select auth.uid())
  )
) with check (
  (select auth.uid()) = user_id and exists (
    select 1 from public.conversations c where c.id = conversation_id and c.user_id = (select auth.uid())
  )
);
create policy "messages_delete_own" on public.messages for delete to authenticated using (
  (select auth.uid()) = user_id and exists (
    select 1 from public.conversations c where c.id = conversation_id and c.user_id = (select auth.uid())
  )
);

-- Fiches de révision et résultats de quiz.
create policy "revision_sheets_select_own" on public.revision_sheets for select to authenticated using ((select auth.uid()) = user_id);
create policy "revision_sheets_insert_own" on public.revision_sheets for insert to authenticated with check (
  (select auth.uid()) = user_id and (subject_id is null or exists (
    select 1 from public.subjects s where s.id = subject_id and s.user_id = (select auth.uid())
  ))
);
create policy "revision_sheets_update_own" on public.revision_sheets for update to authenticated using ((select auth.uid()) = user_id) with check (
  (select auth.uid()) = user_id and (subject_id is null or exists (
    select 1 from public.subjects s where s.id = subject_id and s.user_id = (select auth.uid())
  ))
);
create policy "revision_sheets_delete_own" on public.revision_sheets for delete to authenticated using ((select auth.uid()) = user_id);
create policy "quiz_results_select_own" on public.quiz_results for select to authenticated using ((select auth.uid()) = user_id);
create policy "quiz_results_insert_own" on public.quiz_results for insert to authenticated with check (
  (select auth.uid()) = user_id and (subject_id is null or exists (
    select 1 from public.subjects s where s.id = subject_id and s.user_id = (select auth.uid())
  ))
);
create policy "quiz_results_delete_own" on public.quiz_results for delete to authenticated using ((select auth.uid()) = user_id);

-- Bloque les rôles anonymes et n'accorde que les opérations nécessaires.
revoke all on public.profiles, public.subjects, public.courses, public.conversations, public.messages, public.revision_sheets, public.quiz_results from anon;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.subjects, public.courses, public.conversations, public.messages, public.revision_sheets to authenticated;
grant select, insert, delete on public.quiz_results to authenticated;
