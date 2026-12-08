import 'server-only';
import type { ZodType } from 'zod';
import { database, type Database } from './database.ts';
import { ApiError } from './errors.ts';
import { errorResponse, json, readJson, requireOrigin } from './http.ts';

export function analyticsUnavailable(): never {
  throw new ApiError(503, 'analytics_unavailable', 'Analytics is unavailable.');
}

// Attribution and anonymous counters deliberately have separate payloads and tables.
// Neither endpoint needs Stripe credentials or a user session.
export function analyticsPost<T>(schema: ZodType<T>, limit: number, save: (db: Database, input: T) => Promise<void>) {
  return async function POST(request: Request) {
    try {
      const origin = process.env.SOLTASITE_APP_ORIGIN;
      if (!origin) analyticsUnavailable();
      requireOrigin(request, origin);
      if (request.headers.get('sec-gpc') === '1') return json({ ok: true }, 202);
      const input = schema.parse(await readJson(request, limit));
      const supabaseUrl = process.env.SUPABASE_URL ?? '';
      const supabaseSecret = process.env.SUPABASE_SECRET_KEY ?? '';
      if (!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(supabaseUrl) || !/^sb_secret_\S+$/.test(supabaseSecret)) {
        analyticsUnavailable();
      }
      await save(database({ supabaseUrl, supabaseSecret }), input);
      return json({ ok: true }, 202);
    } catch (error) { return errorResponse(error); }
  };
}
