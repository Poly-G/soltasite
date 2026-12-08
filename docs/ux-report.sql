-- Read-only. Copy the one-row result as JSON into https://soltasite.com/insights.
-- 28 Pacific calendar days including today. No inbox data or session IDs exported.
with bounds as (
  select (now() at time zone 'America/Los_Angeles')::date - 27 as since
), counts as (
  select path, device, metric, sum(total) as n
  from public.soltasite_ux_daily, bounds where day between since and since+27 group by 1,2,3
), maps as (
  select path, device, jsonb_object_agg(metric, n) as metrics from counts group by 1,2
), sessions as (
  select e.landing_path as path, e.source_group as source, e.session_id,
    bool_or(e.event_name='page_view') as visited,
    bool_or(e.event_name='page_view' and e.path='/actor-website-design') as service,
    bool_or(e.event_name='inquiry_click') as inquiry,
    jsonb_agg(distinct encode(sha256(convert_to(split_part(e.dedupe_key, ':', 2),'UTF8')), 'hex'))
      filter (where e.event_name='inquiry_click' and e.dedupe_key ~ '^inquiry_click:[a-f0-9-]{36}$') as refs,
    bool_or(e.event_name='page_view' and e.path='/start') as checkout,
    bool_or(e.event_name='checkout_submit') as submitted,
    bool_or(e.event_name='checkout_session_created') as stripe,
    bool_or(o.request_id is not null) as paid
  from public.soltasite_search_events e
  cross join bounds
  left join public.soltasite_orders o on e.event_name='purchase' and e.request_id=o.request_id
    and o.livemode and o.payment_status='paid'
  where e.created_at >= (since::timestamp at time zone 'America/Los_Angeles')
    and e.created_at <= now() and coalesce(lower(e.utm_source),'') <> 'internal_qa'
  group by 1,2,3
), traffic as (
  select path, source, count(*) filter(where visited) as visits,
    count(*) filter(where service) as service_visits, count(*) filter(where inquiry) as drafts,
    coalesce(jsonb_agg(refs) filter(where refs is not null),'[]'::jsonb) as inquiry_groups,
    count(*) filter(where checkout) as checkout_visits, count(*) filter(where submitted) as submissions,
    count(*) filter(where stripe) as stripe_sessions, count(*) filter(where paid) as purchases
  from sessions group by 1,2
)
select since, (since+27) as through,
  coalesce((select jsonb_agg(maps) from maps),'[]'::jsonb) as heatmaps,
  coalesce((select jsonb_agg(traffic order by visits desc) from traffic),'[]'::jsonb) as traffic
from bounds;
