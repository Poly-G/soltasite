-- Only daily totals. No per-visitor heatmap records or persistent identifiers.
create table public.soltasite_ux_daily (
  day date not null,
  path text not null check (path ~ '^/[a-z-]{0,80}$'),
  device text not null check (device in ('phone','tablet','desktop')),
  metric text not null check (length(metric) between 1 and 100),
  total bigint not null check (total > 0),
  primary key (day, path, device, metric)
);
alter table public.soltasite_ux_daily enable row level security;
revoke all on public.soltasite_ux_daily from public, anon, authenticated, service_role;
grant select, insert, update on public.soltasite_ux_daily to service_role;

create function public.record_soltasite_ux(p_path text, p_device text, p_counts jsonb)
returns void language sql security invoker set search_path = '' as $$
  insert into public.soltasite_ux_daily as d (day, path, device, metric, total)
  select (now() at time zone 'America/Los_Angeles')::date, p_path, p_device, key, value::int
  from jsonb_each_text(p_counts) where value::int between 1 and 40
  order by key
  on conflict (day, path, device, metric) do update set total = d.total + excluded.total;
$$;
revoke all on function public.record_soltasite_ux(text,text,jsonb) from public, anon, authenticated;
grant execute on function public.record_soltasite_ux(text,text,jsonb) to service_role;
