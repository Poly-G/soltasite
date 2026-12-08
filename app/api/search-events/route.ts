import { analyticsPost, analyticsUnavailable } from '@/lib/server/analytics';
import { destinations } from '@/lib/ux';
import { z } from 'zod';

export const runtime = 'nodejs';

const source = z.enum(['direct','google','bing','other_search','chatgpt','perplexity','copilot','claude','gemini','social','paid','referral','unknown']);
const optional = (max: number) => z.string().trim().max(max).nullable();
const inputSchema = z.object({
  consent: z.literal('v2'),
  dedupeKey: z.string().min(8).max(200),
  eventName: z.enum(['page_view','inquiry_click','start_click','checkout_submit','checkout_session_created']),
  sessionId: z.uuid(),
  requestId: z.uuid().nullable(),
  path: z.enum(destinations),
  landingPath: z.enum(destinations),
  referrerHost: optional(255),
  sourceGroup: source,
  utmSource: optional(120),
  utmMedium: optional(120),
  utmCampaign: optional(180),
  utmContent: optional(180),
  utmTerm: optional(180),
}).strict();

export const POST = analyticsPost(inputSchema, 8192, async (db, input) => {
  const saved = await db.from('soltasite_search_events').insert({
    dedupe_key: input.dedupeKey,
    event_name: input.eventName,
    session_id: input.sessionId,
    request_id: input.requestId,
    path: input.path,
    landing_path: input.landingPath,
    referrer_host: input.referrerHost,
    source_group: input.sourceGroup,
    utm_source: input.utmSource,
    utm_medium: input.utmMedium,
    utm_campaign: input.utmCampaign,
    utm_content: input.utmContent,
    utm_term: input.utmTerm,
  });
  if (saved.error && saved.error.code !== '23505') analyticsUnavailable();
});
