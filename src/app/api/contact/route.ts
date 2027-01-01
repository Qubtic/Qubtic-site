import { NextResponse } from 'next/server';
import { contactSchema, MAX_BODY_BYTES, sameOrigin, withinContactLimit } from '@/lib/contact-guard';
import { sendContactEmail } from '@/lib/mail';
import { addInquiryDb } from '@/lib/store';

const sent = 'Thank you. Your message is on its way and we will reply by email.';
const failed = 'Your message did not send. Please try again or email hello@qubtic.tech.';
const reply = (status: number, message: string) => NextResponse.json({ success: status === 200, message }, { status });

export async function POST(request: Request) {
  // Only this website's own pages may post here, and only as JSON.
  if (!sameOrigin(request)) return reply(403, failed);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415, failed);
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) return reply(413, 'That message is too long.');

  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return reply(413, 'That message is too long.');

    let body: unknown;
    try {
      body = JSON.parse(text);
    } catch {
      return reply(400, failed);
    }

    // A hidden field that people never see. Only an automated form filler completes it.
    if (body && typeof body === 'object' && 'website' in body && body.website) return reply(200, sent);

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) return reply(400, parsed.error.issues[0]?.message ?? failed);

    if (!(await withinContactLimit(request, parsed.data.email))) {
      return reply(429, 'You have sent several messages already. Please wait a while or email hello@qubtic.tech.');
    }

    // Keep a copy first, so the enquiry is not lost if the mail server is down.
    let saved = false;
    try {
      saved = (await addInquiryDb(parsed.data)).saved;
    } catch (storeErr) {
      console.warn('Failed saving inquiry to database:', storeErr);
    }

    const emailed = Boolean(await sendContactEmail(parsed.data));

    // Say "sent" only if the message is somewhere we will see it.
    return saved || emailed ? reply(200, sent) : reply(502, failed);
  } catch (error: unknown) {
    console.error('Error handling contact form submission:', error);
    return reply(500, failed);
  }
}
