'use client';

import React, { useState } from 'react';
import { Phone, Send, CheckCircle2, AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

const SERVICE_OPTIONS = [
  'Concrete Driveway Installation',
  'Concrete Driveway Repair',
  'Concrete Patio Installation',
  'Stamped Concrete',
  'Concrete Slab Installation',
  'Concrete Foundation Contractor',
  'Concrete Sidewalk Installation',
  'Concrete Repair',
  'Concrete Leveling',
  'Other / Multiple Services',
];

const CITY_OPTIONS = [
  'Cibolo, TX',
  'Schertz, TX',
  'Selma, TX',
  'New Braunfels, TX',
  'Universal City, TX',
  'Converse, TX',
  'Live Oak / Other Nearby Area',
];

interface QuoteFormProps {
  defaultCity?: string;
  sourcePage: string;
  heading?: string;
  subheading?: string;
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function QuoteForm({
  defaultCity = 'Cibolo, TX',
  sourcePage,
  heading = 'Request a Free Concrete Estimate',
  subheading = 'Share a few quick details about your project. Your request goes straight to our Cibolo estimating team for a fast callback.',
  variant = 'light',
  compact = false,
}: QuoteFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(defaultCity);
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState('');
  const [honey, setHoney] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const isDark = variant === 'dark';

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || !phone.trim()) {
      setErrorMessage('Please enter your name and phone number.');
      setStatus('error');
      return;
    }

    setStatus('submitting');

    try {
      // 1. Validate & optionally send via server API (/api/lead)
      const apiRes = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          city,
          service,
          details,
          sourcePage,
          _honey: honey,
        }),
      });

      const apiData = await apiRes.json();

      if (!apiRes.ok) {
        throw new Error(apiData.error || 'Could not submit your request.');
      }

      // 2. If server did not use Resend, deliver email notification directly to Fndpros@gmail.com via FormSubmit AJAX
      if (!apiData.delivered && apiData.useFormSubmit) {
        const fsRes = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(SITE_CONFIG.notificationEmail)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name,
              phone,
              email: email || 'Not provided',
              city,
              service,
              project_details: details || 'No extra notes provided',
              page_source: sourcePage,
              _subject: `New Concrete Estimate Request (${city}) - ${name}`,
              _template: 'table',
              _captcha: 'false',
              ...(email ? { _replyto: email } : {}),
            }),
          }
        );

        if (!fsRes.ok) {
          throw new Error(
            'Notification service could not be reached right now. Please call +1 (726) 268-4248 directly.'
          );
        }
      }

      setStatus('success');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please call +1 (726) 268-4248 directly.'
      );
      setStatus('error');
    }
  }

  const wrapperClass = isDark
    ? 'rounded-3xl border border-white/25 bg-slate-ink/88 p-6 text-white shadow-2xl backdrop-blur-md sm:p-7'
    : 'rounded-3xl border border-stone-border bg-white p-6 text-slate-ink shadow-xl sm:p-8';

  const labelClass = isDark
    ? 'block text-xs font-bold uppercase tracking-wider text-stone-200 mb-1.5'
    : 'block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5';

  const inputClass = isDark
    ? 'w-full rounded-xl border border-white/20 bg-slate-deep/90 px-3.5 py-2.5 text-sm text-white placeholder:text-stone-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30'
    : 'w-full rounded-xl border border-stone-border bg-stone-bg px-3.5 py-2.5 text-sm text-slate-ink placeholder:text-slate-400 focus:border-copper focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20';

  return (
    <div className={wrapperClass}>
      <div className="mb-5">
        <p
          className={`text-xs font-extrabold uppercase tracking-[0.18em] ${
            isDark ? 'text-orange-400' : 'text-copper'
          }`}
        >
          Free Local Concrete Quote
        </p>
        <h2
          className={`mt-1.5 font-display font-extrabold tracking-tight ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
          } ${isDark ? 'text-white' : 'text-slate-ink'}`}
        >
          {heading}
        </h2>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            isDark ? 'text-stone-300' : 'text-slate-600'
          }`}
        >
          {subheading}
        </p>
      </div>

      {status === 'success' ? (
        <div
          className={`rounded-2xl border p-6 text-center ${
            isDark
              ? 'border-emerald-400/40 bg-emerald-950/50 text-white'
              : 'border-emerald-200 bg-emerald-50 text-slate-ink'
          }`}
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-xl font-extrabold">
            Estimate Request Received!
          </h3>
          <p className={`mt-2 text-sm ${isDark ? 'text-stone-200' : 'text-slate-600'}`}>
            Thank you, <span className="font-bold">{name}</span>. Our Cibolo estimator has been
            notified regarding your <span className="font-semibold">{service}</span> inquiry in{' '}
            <span className="font-semibold">{city}</span> and will reach out at{' '}
            <span className="font-semibold">{phone}</span>.
          </p>
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-copper-bright px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-500"
            >
              <Phone className="h-4 w-4" />
              Need Faster Help? Call {SITE_CONFIG.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => {
                setName('');
                setPhone('');
                setEmail('');
                setDetails('');
                setStatus('idle');
              }}
              className={`rounded-xl border px-4 py-3 text-xs font-bold transition ${
                isDark
                  ? 'border-white/25 text-stone-200 hover:bg-white/10'
                  : 'border-stone-border text-slate-700 hover:bg-stone-soft'
              }`}
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          {/* Hidden Honeypot */}
          <input
            type="text"
            name="_honey"
            value={honey}
            onChange={(e) => setHoney(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor={`name-${sourcePage}`} className={labelClass}>
                Your Name *
              </label>
              <input
                id={`name-${sourcePage}`}
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Smith"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor={`phone-${sourcePage}`} className={labelClass}>
                Phone Number *
              </label>
              <input
                id={`phone-${sourcePage}`}
                name="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(210) 555-0199"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor={`email-${sourcePage}`} className={labelClass}>
                Email Address
              </label>
              <input
                id={`email-${sourcePage}`}
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor={`city-${sourcePage}`} className={labelClass}>
                City / Location
              </label>
              <select
                id={`city-${sourcePage}`}
                name="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={inputClass}
              >
                {CITY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-white text-slate-900">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor={`service-${sourcePage}`} className={labelClass}>
              Concrete Service Needed
            </label>
            <select
              id={`service-${sourcePage}`}
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={inputClass}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-white text-slate-900">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`details-${sourcePage}`} className={labelClass}>
              Project Details (Rough Size, Tear-Out, Finish)
            </label>
            <textarea
              id={`details-${sourcePage}`}
              name="details"
              rows={compact ? 2 : 3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Example: 20x40 driveway replacement in Turning Stone, broom finish..."
              className={inputClass}
            />
          </div>

          {status === 'error' && errorMessage && (
            <div className="flex items-start gap-2 rounded-xl border border-red-400/50 bg-red-500/15 px-3.5 py-2.5 text-xs font-semibold text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <span className={isDark ? 'text-red-200' : 'text-red-700'}>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-copper-bright px-5 py-3.5 font-display text-base font-extrabold text-white shadow-lg shadow-orange-600/30 transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Sending Request...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Get My Free Concrete Estimate</span>
              </>
            )}
          </button>

          <div
            className={`flex flex-wrap items-center justify-between gap-2 pt-1 text-xs ${
              isDark ? 'text-stone-300' : 'text-slate-500'
            }`}
          >
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-orange-400" />
              Fast local callback · Free on-site laser check
            </span>
            <a
              href={SITE_CONFIG.phoneHref}
              className={`font-bold underline underline-offset-4 ${
                isDark ? 'text-orange-300 hover:text-white' : 'text-copper hover:text-slate-ink'
              }`}
            >
              Or call {SITE_CONFIG.phoneShort}
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
