export interface ContactPayload {
  name: string;
  email: string;
  organization?: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface ContactResult {
  status: 'sent' | 'fallback_mailto' | 'error';
  message: string;
  mailtoUrl?: string;
}

const ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() ?? '';
const RATE_LIMIT_KEY = 'ms_contact_last_sent';
const MIN_INTERVAL_MS = 30_000;

export function buildMailtoFallback(payload: ContactPayload, recipientEmail: string): string {
  const subject = encodeURIComponent(`[Portfolio] ${payload.subject}`);
  const bodyLines = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.organization ? `Organization: ${payload.organization}` : null,
    '',
    payload.message,
  ].filter(Boolean);
  const body = encodeURIComponent(bodyLines.join('\n'));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function isContactEndpointConfigured(): boolean {
  return Boolean(ENDPOINT);
}

export async function submitContactForm(
  payload: ContactPayload,
  recipientEmail: string,
): Promise<ContactResult> {
  // Spam honeypot check
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return {
      status: 'error',
      message: 'Submission rejected by spam protection.',
    };
  }

  // Client-side rate limiting
  try {
    const lastSent = Number(sessionStorage.getItem(RATE_LIMIT_KEY) || '0');
    if (lastSent && Date.now() - lastSent < MIN_INTERVAL_MS) {
      return {
        status: 'error',
        message: 'Please wait a moment before sending another message.',
      };
    }
  } catch {
    // Ignore storage issues
  }

  if (!ENDPOINT) {
    return {
      status: 'fallback_mailto',
      message:
        'Direct email delivery endpoint is not configured in this static build. Use the prepared email link below to send your message directly from your email client.',
      mailtoUrl: buildMailtoFallback(payload, recipientEmail),
    };
  }

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        organization: payload.organization || 'Not specified',
        subject: payload.subject,
        message: payload.message,
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: `Delivery failed (HTTP ${response.status}). You can email ${recipientEmail} directly.`,
        mailtoUrl: buildMailtoFallback(payload, recipientEmail),
      };
    }

    try {
      sessionStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
    } catch {
      // Ignore storage issues
    }

    return {
      status: 'sent',
      message: 'Thank you — your message was accepted for delivery.',
    };
  } catch {
    return {
      status: 'error',
      message: `Network error while sending your message. Please email ${recipientEmail} directly.`,
      mailtoUrl: buildMailtoFallback(payload, recipientEmail),
    };
  }
}
