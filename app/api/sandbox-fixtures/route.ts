import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { loadAuthorizedPaidOrder } from '@/lib/server/orders';

export async function GET() {
  if (process.env.VERCEL_ENV !== 'preview' || process.env.SOLTASITE_STRIPE_MODE !== 'test' ||
    process.env.VERCEL_GIT_COMMIT_REF !== 'build/nextjs-supabase-conversion' ||
    !(await loadAuthorizedPaidOrder())) return new Response(null, { status: 404 });
  const photo = await readFile(join(process.cwd(), 'tests/fixtures/hosted-checkout/sandbox-headshot.png'));
  const resume = await readFile(join(process.cwd(), 'tests/fixtures/hosted-checkout/sandbox-resume.pdf'));
  return Response.json({ photo: photo.toString('base64'), resume: resume.toString('base64') }, {headers: {'Cache-Control':'private, no-store'}});
}
