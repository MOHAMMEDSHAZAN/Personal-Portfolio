import { Award, ExternalLink, X } from 'lucide-react';
import type { CertificateItem } from '../../data/certificates';
import { Badge } from '../ui/Badge';

interface CertModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertModal({ certificate, onClose }: CertModalProps) {
  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${certificate.title} details`}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="glass-panel relative z-10 w-full max-w-lg rounded-2xl p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
          className="absolute right-4 top-4 rounded-lg border border-midnight-border p-1.5 text-text-secondary transition hover:text-text-primary"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan">
          <Award className="h-6 w-6" />
        </div>

        <Badge variant="cyan">{certificate.category}</Badge>
        <h3 className="mt-3 font-display text-2xl font-bold text-text-primary">
          {certificate.title}
        </h3>
        <p className="mt-1 text-sm text-text-secondary">Issued by {certificate.issuer}</p>

        <div className="mt-5 rounded-xl border border-midnight-border bg-midnight-secondary/80 p-4 text-sm text-text-secondary">
          <p>{certificate.notes}</p>
          <p className="mt-3 font-mono text-[11px] text-text-secondary">
            Date: <span className="text-text-primary">{certificate.issueDate}</span>
          </p>
          {certificate.credentialId && (
            <p className="mt-1 font-mono text-[11px] text-text-secondary">
              Credential ID: <span className="text-text-primary">{certificate.credentialId}</span>
            </p>
          )}
        </div>

        {certificate.assetPath ? (
          <img
            src={certificate.assetPath}
            alt={certificate.title}
            className="mt-5 max-h-72 w-full rounded-xl border border-midnight-border object-contain"
          />
        ) : (
          <p className="mt-4 rounded-lg border border-midnight-border bg-midnight-card/60 p-3 font-mono text-[11px] text-text-secondary">
            Asset slot ready: add the official certificate image/PDF under{' '}
            <code className="text-accent-cyan">public/certificates/</code> and link{' '}
            <code className="text-accent-cyan">assetPath</code> in{' '}
            <code className="text-accent-cyan">src/data/certificates.ts</code>.
          </p>
        )}

        {certificate.verificationUrl && (
          <a
            href={certificate.verificationUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent-blue px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent-blue/80"
          >
            Verify Credential
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
