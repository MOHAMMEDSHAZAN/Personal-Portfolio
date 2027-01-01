import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle2, ExternalLink, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import {
  isContactEndpointConfigured,
  submitContactForm,
  type ContactResult,
} from '../services/contactService';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/animations/Reveal';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid professional email.'),
  organization: z.string().trim().optional(),
  subject: z.string().trim().min(3, 'Please provide a brief subject.'),
  message: z.string().trim().min(12, 'Please share at least a short message (12+ characters).'),
  honeypot: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [result, setResult] = useState<ContactResult | null>(null);
  const endpointReady = isContactEndpointConfigured();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      organization: '',
      subject: '',
      message: '',
      honeypot: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setResult(null);
    const res = await submitContactForm(data, PROFILE.email);
    setResult(res);
    if (res.status === 'sent') {
      reset();
    }
  };

  return (
    <section
      id="contact"
      className="signature-contact relative border-t border-midnight-border bg-midnight-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-5">
            <SectionHeader
              eyebrow="Contact"
              title="Let's build something meaningful."
              subtitle="I am interested in software engineering, full-stack development, and AI/ML opportunities. I welcome conversations about internships, entry-level engineering roles, collaborations, and meaningful technology projects."
              className="mb-8"
            />

            <div className="space-y-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="glass-panel glass-panel-hover flex items-center gap-4 rounded-xl p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-cyan/15 text-accent-cyan">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    Professional Email
                  </p>
                  <p className="break-all text-sm font-medium text-text-primary">{PROFILE.email}</p>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-panel glass-panel-hover flex items-center gap-4 rounded-xl p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-blue/15 text-accent-cyan">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    LinkedIn
                  </p>
                  <p className="break-all text-sm font-medium text-text-primary">
                    Connect with Mohammed Shazan
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-panel glass-panel-hover flex items-center gap-4 rounded-xl p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-midnight-elevated text-text-primary">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    GitHub
                  </p>
                  <p className="break-all text-sm font-medium text-text-primary">
                    github.com/{PROFILE.githubUsername}
                  </p>
                </div>
              </a>

              <div className="glass-panel flex items-center gap-4 rounded-xl p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-indigo/15 text-accent-cyan">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    Location
                  </p>
                  <p className="break-all text-sm font-medium text-text-primary">{PROFILE.location}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="glass-panel space-y-5 rounded-2xl p-6 sm:p-8"
            >
              {!endpointReady && (
                <div className="rounded-xl border border-accent-cyan/30 bg-accent-cyan/10 p-3 text-xs text-accent-cyan">
                  This form prepares a message in your email app so you can review and send it directly.
                </div>
              )}

              {/* Hidden honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
                {...register('honeypot')}
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-text-primary">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    {...register('name')}
                    className="w-full rounded-xl border border-midnight-border bg-midnight-secondary px-4 py-2.5 text-sm text-text-primary focus:border-accent-cyan focus:outline-none"
                    placeholder="Recruiter or Engineer Name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-status-error">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-text-primary">
                    Professional Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    {...register('email')}
                    className="w-full rounded-xl border border-midnight-border bg-midnight-secondary px-4 py-2.5 text-sm text-text-primary focus:border-accent-cyan focus:outline-none"
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-status-error">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-org" className="mb-1.5 block text-xs font-medium text-text-primary">
                    Organization
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    {...register('organization')}
                    className="w-full rounded-xl border border-midnight-border bg-midnight-secondary px-4 py-2.5 text-sm text-text-primary focus:border-accent-cyan focus:outline-none"
                    placeholder="Company or University (optional)"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-text-primary">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    {...register('subject')}
                    className="w-full rounded-xl border border-midnight-border bg-midnight-secondary px-4 py-2.5 text-sm text-text-primary focus:border-accent-cyan focus:outline-none"
                    placeholder="SDE-1 / Internship / Collaboration"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-status-error">{errors.subject.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-text-primary">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  {...register('message')}
                  className="w-full resize-y rounded-xl border border-midnight-border bg-midnight-secondary px-4 py-2.5 text-sm text-text-primary focus:border-accent-cyan focus:outline-none"
                  placeholder="Share role details, timeline, or project idea..."
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-status-error">{errors.message.message}</p>
                )}
              </div>

              {result && (
                <div
                  role="status"
                  className={`flex flex-col gap-2 rounded-xl border p-4 text-xs ${
                    result.status === 'sent'
                      ? 'border-status-success/40 bg-status-success/10 text-emerald-200'
                      : result.status === 'fallback_mailto'
                        ? 'border-accent-cyan/40 bg-accent-cyan/10 text-accent-cyan'
                        : 'border-status-error/40 bg-status-error/10 text-red-200'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {result.status === 'sent' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-status-success" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
                    )}
                    <span>{result.message}</span>
                  </div>
                  {result.mailtoUrl && (
                    <a
                      href={result.mailtoUrl}
                      className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-accent-blue px-3.5 py-2 font-semibold text-white transition hover:bg-accent-blue/80"
                    >
                      Open Prepared Email
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-blue px-6 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition hover:bg-accent-blue/80 disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {isSubmitting ? 'Processing...' : endpointReady ? 'Send Message' : 'Prepare Email'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
