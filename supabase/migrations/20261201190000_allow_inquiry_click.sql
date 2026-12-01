alter table public.soltasite_search_events
  drop constraint soltasite_search_events_event_name_check,
  add constraint soltasite_search_events_event_name_check check (
    event_name in ('page_view', 'start_click', 'inquiry_click', 'checkout_submit', 'checkout_session_created', 'purchase')
  );
