import { type FormEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { DEVELOPER } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; senderName: string }
  | { kind: 'activation'; message: string; gmailUrl: string; mailtoUrl: string }
  | { kind: 'error'; message: string; gmailUrl: string; mailtoUrl: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 140;
const MAX_MESSAGE_LENGTH = 2000;
const MIN_FILL_TIME_MS = 2500;
const COOLDOWN_MS = 60_000;
const COOLDOWN_STORAGE_KEY = 'portfolio_contact_last_sent_at';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${DEVELOPER.email}`;

function validate(values: ContactFormState): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > MAX_NAME_LENGTH) {
    errors.name = `Name must be ${MAX_NAME_LENGTH} characters or fewer.`;
  }

  if (!EMAIL_REGEX.test(email) || email.length > MAX_EMAIL_LENGTH) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please add a short subject line (at least 3 characters).';
  } else if (subject.length > MAX_SUBJECT_LENGTH) {
    errors.subject = `Subject must be ${MAX_SUBJECT_LENGTH} characters or fewer.`;
  }

  if (message.length < 15) {
    errors.message = 'Please include at least 15 characters in your message.';
  } else if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  }

  return errors;
}

function buildEmailLinks(values: ContactFormState) {
  const body = [
    `Hi ${DEVELOPER.name},`,
    '',
    values.message.trim(),
    '',
    `From: ${values.name.trim()} (${values.email.trim()})`,
  ].join('\n');

  const encodedSubject = encodeURIComponent(values.subject.trim());
  const encodedBody = encodeURIComponent(body);

  return {
    mailtoUrl: `mailto:${DEVELOPER.email}?subject=${encodedSubject}&body=${encodedBody}`,
    gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      DEVELOPER.email,
    )}&su=${encodedSubject}&body=${encodedBody}`,
  };
}

function getRemainingCooldownSeconds(): number {
  try {
    const raw = window.localStorage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return 0;
    const elapsed = Date.now() - Number(raw);
    if (!Number.isFinite(elapsed) || elapsed >= COOLDOWN_MS) return 0;
    return Math.ceil((COOLDOWN_MS - elapsed) / 1000);
  } catch {
    return 0;
  }
}

export function Contact() {
  const [values, setValues] = useState<ContactFormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({ kind: 'idle' });
  const [cooldownLeft, setCooldownLeft] = useState(0);

  const mountedAtRef = useRef<number>(Date.now());
  const inFlightRef = useRef(false);

  useEffect(() => {
    mountedAtRef.current = Date.now();
    setCooldownLeft(getRemainingCooldownSeconds());
  }, []);

  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const timer = window.setInterval(() => {
      const next = getRemainingCooldownSeconds();
      setCooldownLeft(next);
      if (next <= 0) {
        window.clearInterval(timer);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownLeft]);

  const handleField = (field: keyof ContactFormState, next: string) => {
    setValues((prev) => ({ ...prev, [field]: next }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.kind === 'error' || status.kind === 'activation') {
      setStatus({ kind: 'idle' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${DEVELOPER.email}`;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlightRef.current) return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ kind: 'idle' });
      return;
    }

    const { gmailUrl, mailtoUrl } = buildEmailLinks(values);

    // Spam guard 1: hidden honeypot field filled by bots
    if (honeypot.trim().length > 0) {
      setStatus({ kind: 'success', senderName: values.name.trim() });
      setValues({ name: '', email: '', subject: '', message: '' });
      setHoneypot('');
      return;
    }

    // Spam guard 2: reject instant automated submissions
    if (Date.now() - mountedAtRef.current < MIN_FILL_TIME_MS) {
      setStatus({
        kind: 'error',
        message: 'Please take a moment before submitting your message.',
        gmailUrl,
        mailtoUrl,
      });
      return;
    }

    // Spam guard 3: client-side cooldown between messages
    const remaining = getRemainingCooldownSeconds();
    if (remaining > 0) {
      setCooldownLeft(remaining);
      setStatus({
        kind: 'error',
        message: `You recently sent a message. Please wait ${remaining}s before sending another.`,
        gmailUrl,
        mailtoUrl,
      });
      return;
    }

    inFlightRef.current = true;
    setErrors({});
    setStatus({ kind: 'submitting' });

    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedSubject = values.subject.trim();
    const trimmedMessage = values.message.trim();

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          _subject: `Portfolio Contact: ${trimmedSubject}`,
          _replyto: trimmedEmail,
          _template: 'table',
          _captcha: 'false',
          _honey: '',
        }),
      });

      let payload: { success?: boolean | string; message?: string } = {};
      try {
        payload = (await response.json()) as {
          success?: boolean | string;
          message?: string;
        };
      } catch {
        payload = {};
      }

      const isSuccess =
        response.ok &&
        (payload.success === true || payload.success === 'true');

      if (isSuccess) {
        try {
          window.localStorage.setItem(
            COOLDOWN_STORAGE_KEY,
            String(Date.now()),
          );
        } catch {
          // Ignore storage errors in restricted iframes.
        }
        setCooldownLeft(Math.ceil(COOLDOWN_MS / 1000));
        setValues({ name: '', email: '', subject: '', message: '' });
        setHoneypot('');
        setStatus({ kind: 'success', senderName: trimmedName });
        return;
      }

      const serverMessage = payload.message?.trim() ?? '';
      if (/activat/i.test(serverMessage)) {
        setStatus({
          kind: 'activation',
          message:
            'This email endpoint needs a one-time activation. Please ask the site owner to click the confirmation link sent to their inbox, or send directly using Gmail below.',
          gmailUrl,
          mailtoUrl,
        });
        return;
      }

      setStatus({
        kind: 'error',
        message:
          serverMessage ||
          'Unable to send your message right now. Please try again or use one of the direct email options below.',
        gmailUrl,
        mailtoUrl,
      });
    } catch {
      setStatus({
        kind: 'error',
        message:
          'Network error while sending your message. Please check your connection and try again, or send directly via Gmail below.',
        gmailUrl,
        mailtoUrl,
      });
    } finally {
      inFlightRef.current = false;
    }
  };

  const isSubmitting = status.kind === 'submitting';
  const messageLength = values.message.length;

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] py-24 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              index="Contact"
              title="Let's Build Something Together"
              description="Open to software engineering opportunities, internships, collaborative projects and meaningful technical discussions."
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]"
            >
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs text-[#94A3B8]">Email</p>
                  <a
                    href={`mailto:${DEVELOPER.email}`}
                    className="mt-1 flex items-center gap-2 truncate text-sm font-medium text-[#F1F5F9] transition-colors hover:text-[#38BDF8]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                    <span className="truncate">{DEVELOPER.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.12] px-3 py-1.5 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/70 hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#22D3EE]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4">
                <p className="text-xs text-[#94A3B8]">Location</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#F1F5F9]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{DEVELOPER.shortLocation}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-4 text-sm">
                <a
                  href={DEVELOPER.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-[#CBD5E1] transition-colors hover:text-[#38BDF8]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={DEVELOPER.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-[#CBD5E1] transition-colors hover:text-[#38BDF8]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={DEVELOPER.hackerrankUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-[#CBD5E1] transition-colors hover:text-[#38BDF8]"
                >
                  <Code2 className="h-4 w-4" />
                  <span>HackerRank</span>
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={isSubmitting}
              className="glass-panel rounded-2xl border border-white/[0.09] p-6 md:p-9"
            >
              {/* Invisible honeypot field for bot spam protection */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#E2E8F0]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={MAX_NAME_LENGTH}
                    disabled={isSubmitting}
                    value={values.name}
                    onChange={(event) => handleField('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Your full name"
                    className="mt-2 h-11 w-full rounded-lg border border-white/[0.12] bg-[#060912] px-3.5 text-sm text-[#F1F5F9] placeholder:text-[#64748B] transition-colors focus:border-[#38BDF8] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                  />
                  {errors.name ? (
                    <p
                      id="error-name"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#E2E8F0]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={MAX_EMAIL_LENGTH}
                    disabled={isSubmitting}
                    value={values.email}
                    onChange={(event) => handleField('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@company.com"
                    className="mt-2 h-11 w-full rounded-lg border border-white/[0.12] bg-[#060912] px-3.5 text-sm text-[#F1F5F9] placeholder:text-[#64748B] transition-colors focus:border-[#38BDF8] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                  />
                  {errors.email ? (
                    <p
                      id="error-email"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#E2E8F0]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={MAX_SUBJECT_LENGTH}
                  disabled={isSubmitting}
                  value={values.subject}
                  onChange={(event) => handleField('subject', event.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Internship / Software Role / Collaboration"
                  className="mt-2 h-11 w-full rounded-lg border border-white/[0.12] bg-[#060912] px-3.5 text-sm text-[#F1F5F9] placeholder:text-[#64748B] transition-colors focus:border-[#38BDF8] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                />
                {errors.subject ? (
                  <p
                    id="error-subject"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#E2E8F0]"
                  >
                    Message
                  </label>
                  <span
                    className={`font-mono text-[11px] ${
                      messageLength > MAX_MESSAGE_LENGTH - 100
                        ? 'text-amber-300'
                        : 'text-[#64748B]'
                    }`}
                  >
                    {messageLength} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={MAX_MESSAGE_LENGTH}
                  disabled={isSubmitting}
                  value={values.message}
                  onChange={(event) => handleField('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Share role details, project scope, or how we can connect..."
                  className="mt-2 w-full resize-y rounded-lg border border-white/[0.12] bg-[#060912] px-3.5 py-3 text-sm leading-[1.6] text-[#F1F5F9] placeholder:text-[#64748B] transition-colors focus:border-[#38BDF8] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                />
                {errors.message ? (
                  <p
                    id="error-message"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FCA5A5]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                ) : null}
              </div>

              {status.kind === 'success' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-400/35 bg-emerald-400/10 p-4 text-xs leading-[1.65] text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <div>
                    <p className="font-semibold text-emerald-200">
                      Message sent successfully
                    </p>
                    <p className="mt-0.5 text-emerald-100/90">
                      Thank you{status.senderName ? `, ${status.senderName}` : ''}!
                      Your message has been delivered directly to{' '}
                      {DEVELOPER.email}.
                    </p>
                  </div>
                </div>
              ) : null}

              {status.kind === 'activation' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 rounded-xl border border-amber-400/40 bg-amber-400/10 p-4 text-xs leading-[1.65] text-amber-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <p>{status.message}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-4 pl-6">
                    <a
                      href={status.gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-amber-200 underline-offset-4 hover:underline"
                    >
                      <span>Send via Gmail</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={status.mailtoUrl}
                      className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8] underline-offset-4 hover:underline"
                    >
                      <span>Open Email App</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ) : null}

              {status.kind === 'error' ? (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-rose-400/40 bg-rose-500/10 p-4 text-xs leading-[1.65] text-rose-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    <p>{status.message}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-4 pl-6">
                    <a
                      href={status.gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8] underline-offset-4 hover:underline"
                    >
                      <span>Send via Gmail</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={status.mailtoUrl}
                      className="inline-flex items-center gap-1.5 font-medium text-rose-200 underline-offset-4 hover:underline"
                    >
                      <span>Open Email App</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#94A3B8]">
                  {cooldownLeft > 0
                    ? `You can send another message in ${cooldownLeft}s.`
                    : `Delivered directly to ${DEVELOPER.email}.`}
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting || cooldownLeft > 0}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-6 py-2.5 text-sm font-semibold text-[#060913] transition-all duration-150 hover:brightness-110 hover:shadow-[0_0_26px_-4px_rgba(56,189,248,0.5)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:brightness-100"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
