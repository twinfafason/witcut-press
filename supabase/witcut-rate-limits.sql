-- WITCUT /api/drip 전역(인스턴스 공유) 호출 제한 저장소
-- Supabase SQL Editor에서 한 번 실행하세요. 여러 번 실행해도 안전합니다.
--
-- · 표: public.witcut_rate_limits (IP별 요청 시각 한 줄씩)
-- · 함수: public.witcut_rate_limit_hit(p_ip, p_minute_limit, p_hour_limit)
--   같은 IP의 동시 요청을 잠금으로 한 줄로 세워, 1분 창과 1시간 창을 정확하게 센다.
--   한도 안이면 지금 시각을 기록하고 allowed=true, 넘었으면 기록하지 않고
--   allowed=false + retry_after(초)를 돌려준다. (차단된 요청은 카운트에 쌓이지 않는다)
-- · 표와 함수는 service_role 전용입니다(anon/authenticated 권한 회수, RLS 켜짐 · 정책 없음).

create table if not exists public.witcut_rate_limits (
  ip text not null,
  hit_at timestamptz not null default now()
);

create index if not exists witcut_rate_limits_ip_hit_at_idx
  on public.witcut_rate_limits (ip, hit_at);

create index if not exists witcut_rate_limits_hit_at_idx
  on public.witcut_rate_limits (hit_at);

alter table public.witcut_rate_limits enable row level security;
revoke all on table public.witcut_rate_limits from anon, authenticated;

create or replace function public.witcut_rate_limit_hit(
  p_ip text,
  p_minute_limit int default 5,
  p_hour_limit int default 20
)
returns table (allowed boolean, retry_after int)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_now timestamptz := now();
  v_minute_limit int := greatest(1, coalesce(p_minute_limit, 5));
  v_hour_limit int := greatest(1, coalesce(p_hour_limit, 20));
  v_min_count int;
  v_hour_count int;
  v_oldest_minute timestamptz;
  v_oldest_hour timestamptz;
  v_wait_seconds int;
begin
  if p_ip is null or length(trim(p_ip)) = 0 then
    return query select false, 1;
    return;
  end if;

  -- 같은 IP의 동시 요청을 한 줄로 세워 정확하게 센다.
  perform pg_advisory_xact_lock(hashtext('witcut_rate_limits:' || p_ip));

  -- 1시간이 지난 기록은 어느 IP 것이든 정리한다.
  delete from public.witcut_rate_limits where hit_at <= v_now - interval '1 hour';

  select count(*),
         count(*) filter (where hit_at > v_now - interval '1 minute'),
         min(hit_at),
         min(hit_at) filter (where hit_at > v_now - interval '1 minute')
    into v_hour_count, v_min_count, v_oldest_hour, v_oldest_minute
    from public.witcut_rate_limits
   where ip = p_ip;

  if v_hour_count >= v_hour_limit then
    v_wait_seconds := ceil(extract(epoch from ((v_oldest_hour + interval '1 hour') - v_now)))::int;
    return query select false, greatest(1, v_wait_seconds);
    return;
  end if;

  if v_min_count >= v_minute_limit then
    v_wait_seconds := ceil(extract(epoch from ((v_oldest_minute + interval '1 minute') - v_now)))::int;
    return query select false, greatest(1, v_wait_seconds);
    return;
  end if;

  insert into public.witcut_rate_limits (ip, hit_at) values (p_ip, v_now);
  return query select true, 0;
end;
$$;

revoke all on function public.witcut_rate_limit_hit(text, int, int) from public, anon, authenticated;
grant execute on function public.witcut_rate_limit_hit(text, int, int) to service_role;
