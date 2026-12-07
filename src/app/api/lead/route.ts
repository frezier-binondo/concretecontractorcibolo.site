import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';

interface LeadPayload {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  service?: string;
  details?: string;
  sourcePage?: string;
  _honey?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;

    // Silent honeypot check for spam bots
    if (body._honey && body._honey.trim().length > 0) {
      return NextResponse.json({ ok: true, delivered: true });
    }

    const name = (body.name || '').trim();
    const phone = (body.phone || '').trim();
    const email = (body.email || '').trim();
    const city = (body.city || 'Cibolo, TX').trim();
    const service = (body.service || 'General Concrete Estimate').trim();
    const details = (body.details || '').trim();
    const sourcePage = (body.sourcePage || 'Website').trim();

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: 'Please provide your name and phone number.' },
        { status: 400 }
      );
    }

    const recipient = SITE_CONFIG.notificationEmail;
    const subject = `New Concrete Estimate Request (${city}) - ${name}`;
    const textBody = [
      `New Lead from ${SITE_CONFIG.brandName}`,
      `----------------------------------------`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || 'Not provided'}`,
      `City / Area: ${city}`,
      `Service Needed: ${service}`,
      `Page Submitted From: ${sourcePage}`,
      ``,
      `Project Details:`,
      details || 'No additional notes provided.',
    ].join('\n');

    // Optional Resend server-side delivery when RESEND_API_KEY is configured
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Valleyrock Concrete Cibolo <onboarding@resend.dev>',
          to: [recipient],
          reply_to: email || undefined,
          subject,
          text: textBody,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({ ok: true, delivered: true, provider: 'resend' });
      }
    }

    // Default zero-config mode: instruct client to relay directly to FormSubmit AJAX endpoint
    // using real browser Origin/Referer headers so email notifications arrive at Fndpros@gmail.com.
    return NextResponse.json({
      ok: true,
      delivered: false,
      useFormSubmit: true,
      recipient,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process your request. Please call us directly.' },
      { status: 500 }
    );
  }
}
