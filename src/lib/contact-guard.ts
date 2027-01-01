import 'server-only';
import { createHmac } from 'node:crypto';
import { z } from 'zod';
import { serviceCatalog } from '@/data/serviceCatalog';
import { supabase } from './supabase';

/** Checks for the public contact form: what may come in, from where and how often. */

export const MAX_BODY_BYTES = 20_000;

const services = ['General enquiry', 'Something else', ...serviceCatalog.map((item) => item.title)];

/** One line of text: no line breaks or other control characters, so it is safe in a mail header. */
const line = (max: number) =>
  z.string().max(max * 2).transform((value) => value.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').trim()).pipe(z.string().max(max));

export const contactSchema = z.object({
  // The name is repeated in the confirmation email, so links are refused to stop it carrying spam.
  name: line(80).pipe(z.string().min(2, 'Please tell us your name').refine((value) => !/[<>"]|https?:|www\.|:\/\//i.test(value), 'Please enter your name without links or symbols')),
  email: z.string().trim().max(254, 'Please check your email address').pipe(z.email('Please check your email address')),
  company: line(120).optional(),
  service: z.string().refine((value) => services.includes(value), 'Please choose what you need').default('General enquiry'),
  budget: z.enum(['<$1K', '$1K-$5K', '$5K-$15K', '$15K-$30K', '$30K+', 'Not specified']).default('Not specified'),
  message: z
    .string()
    .transform((value) => value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim())
    .pipe(z.string().min(10, 'Please write a little more, at least 10 characters').max(4000, 'Please keep your message under 4,000 characters')),
});

/** True only for a request made by a page on this same website. */
export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const WINDOW_SECONDS = 900;
const hits = new Map<string, number[]>();

function withinMemoryLimit(key: string, max: number) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_SECONDS * 1000);
  if (recent.length >= max) return false;
  hits.set(key, [...recent, now]);
  return true;
}

/**
 * Limits how often one visitor or one email address can send. The database count is
 * shared by all servers; the count in memory still applies if the database cannot be reached.
 */
export async function withinContactLimit(request: Request, email: string) {
  const ip = request.headers.get('x-real-ip') || (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const limits = [[`contact:ip:${ip}`, 5], [`contact:email:${email.toLowerCase()}`, 3]] as const;
  for (const [identity, max] of limits) {
    if (!withinMemoryLimit(identity, max)) return false;
    const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!secret) continue;
    const bucket = createHmac('sha256', secret).update(identity).digest('hex');
    const { data, error } = await supabase.rpc('billing_throttle', { p_bucket: bucket, p_limit: max, p_seconds: WINDOW_SECONDS });
    if (!error && data !== true) return false;
  }
  return true;
}
