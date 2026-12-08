-- Solta Site | Last 28 Pacific calendar days, including today.
-- Run, then Export / Copy as JSON for https://soltasite.com/insights
with bounds as (
  select (now() at time zone 'America/Los_Angeles')::date - 27 as since
), counts as (
  select path, device, metric, sum(total) as n
  from public.soltasite_ux_daily, bounds where day >= since group by 1,2,3
), maps as (
  select path, device, jsonb_object_agg(metric, n) as metrics from counts group by 1,2
), sessions as (
  select landing_path as path, source_group as source, session_id,
    bool_or(event_name='page_view') as visited,
    bool_or(event_name='page_view' and e.path='/actor-website-design') as service,
    bool_or(event_name='inquiry_click') as inquiry,
    bool_or(event_name='purchase') as paid
  from public.soltasite_search_events e, bounds
  where created_at >= (since::timestamp at time zone 'America/Los_Angeles')
    and coalesce(lower(utm_source),'') <> 'internal_qa'
  group by 1,2,3
), traffic as (
  select path, source, count(*) filter(where visited) as visits,
    count(*) filter(where service) as service_visits,
    count(*) filter(where inquiry) as drafts, count(*) filter(where paid) as purchases
  from sessions group by 1,2
)
select since, (since+27) as through,
  coalesce((select jsonb_agg(maps) from maps),'[]'::jsonb) as heatmaps,
  coalesce((select jsonb_agg(traffic order by visits desc) from traffic),'[]'::jsonb) as traffic
from bounds;
