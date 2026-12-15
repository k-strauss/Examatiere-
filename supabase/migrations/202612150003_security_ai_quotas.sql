-- Examatiere : quotas anti-abus pour les appels coûteux à l'IA.
-- La table n'est jamais directement accessible depuis le navigateur.
create table if not exists public.ai_usage_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists ai_usage_events_user_created_idx
  on public.ai_usage_events(user_id, created_at desc);
alter table public.ai_usage_events enable row level security;
revoke all on public.ai_usage_events from anon, authenticated;

-- Un seul appel RPC par requête IA, quotas atomiques par compte : 8/minute et 100/jour.
drop function if exists public.consume_ai_quota(uuid, integer, integer);
create or replace function public.consume_ai_quota(p_user_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  minute_count integer;
  day_count integer;
begin
  if auth.uid() is null or auth.uid() <> p_user_id then
    raise exception 'not allowed';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user_id::text, 0));

  delete from public.ai_usage_events
  where user_id = p_user_id and created_at < now() - interval '2 days';

  select count(*) into minute_count
  from public.ai_usage_events
  where user_id = p_user_id and created_at > now() - interval '1 minute';

  select count(*) into day_count
  from public.ai_usage_events
  where user_id = p_user_id and created_at > now() - interval '1 day';

  if minute_count >= 8 or day_count >= 100 then
    return false;
  end if;

  insert into public.ai_usage_events(user_id) values (p_user_id);
  return true;
end;
$$;

revoke all on function public.consume_ai_quota(uuid) from public, anon;
grant execute on function public.consume_ai_quota(uuid) to authenticated;
