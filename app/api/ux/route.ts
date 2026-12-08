import { analyticsPost, analyticsUnavailable } from '@/lib/server/analytics';
import { z } from 'zod';
import { publicPages, uxMetrics } from '@/lib/ux';

const schema = z.object({
  consent: z.literal('v2'),
  path: z.enum(publicPages),
  device: z.enum(['phone', 'tablet', 'desktop']),
  counts: z.record(z.string().refine(key => uxMetrics.has(key)), z.number().int().min(1).max(40))
    .refine(counts => Object.values(counts).reduce((a, b) => a + b, 0) <= 85),
}).strict();

export const POST = analyticsPost(schema, 4096, async (db, { path, device, counts }) => {
  const { error } = await db.rpc('record_soltasite_ux', { p_path: path, p_device: device, p_counts: counts });
  if (error) analyticsUnavailable();
});
