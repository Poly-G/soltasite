import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { publicPages, uxMetrics } from '@/lib/ux';
import { ApiError } from '@/lib/server/errors';
import { errorResponse, json, readJson, requireOrigin } from '@/lib/server/http';

const schema = z.object({
  consent: z.literal('v2'),
  path: z.enum(publicPages),
  device: z.enum(['phone', 'tablet', 'desktop']),
  counts: z.record(z.string().refine(key => uxMetrics.has(key)), z.number().int().min(1).max(40))
    .refine(counts => Object.values(counts).reduce((a, b) => a + b, 0) <= 85),
}).strict();

export async function POST(request: Request) {
  try {
    const origin = process.env.SOLTASITE_APP_ORIGIN;
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!origin || !url || !key) throw new ApiError(503, 'unavailable', 'Analytics is unavailable.');
    requireOrigin(request, origin);
    if (request.headers.get('sec-gpc') === '1') return json({ ok: true }, 202);
    const { path, device, counts } = schema.parse(await readJson(request, 4096));
    const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
    const { error } = await db.rpc('record_soltasite_ux', { p_path: path, p_device: device, p_counts: counts });
    if (error) throw new ApiError(503, 'unavailable', 'Analytics is unavailable.');
    return json({ ok: true }, 202);
  } catch (error) { return errorResponse(error); }
}
