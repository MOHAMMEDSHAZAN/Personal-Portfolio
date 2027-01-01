import { useEffect, useRef, useState } from 'react';
import { ExternalLink, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import type { CertificateItem } from '../../data/certificates';

interface CertModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  position: string;
}

export function CertModal({ certificate, onClose, onPrevious, onNext, position }: CertModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState(false);
  const isOpen = certificate !== null;

  useEffect(() => {
    const node = dialog.current;
    if (!node || !isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    if (!node.open) node.showModal();
    closeButton.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      if (node.open) node.close();
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [isOpen]);
  useEffect(() => { setZoom(false); }, [certificate?.id]);

  return (
    <dialog ref={dialog} className="certificate-viewer" aria-label={certificate ? `${certificate.title} certificate preview` : 'Certificate preview'}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => { if (event.key === 'ArrowLeft') onPrevious(); if (event.key === 'ArrowRight') onNext(); }}>
      {certificate && <div className="certificate-viewer-shell">
        <header className="certificate-viewer-header">
          <div><p className="certificate-viewer-kicker">Original certificate · {position}</p><h3>{certificate.title}</h3><p>{certificate.issuer} · {certificate.issueDate}</p></div>
          <button ref={closeButton} type="button" onClick={onClose} aria-label="Close certificate preview"><X size={21}/></button>
        </header>
        <div className={`certificate-viewer-image ${zoom ? 'certificate-viewer-zoomed' : ''}`}>
          <img key={certificate.id} src={certificate.assetPath} alt={`Original ${certificate.title} certificate awarded to Mohammed Shazan`} />
        </div>
        <footer className="certificate-viewer-footer">
          <button type="button" onClick={onPrevious} aria-label="Previous certificate"><ChevronLeft size={18}/> Previous</button>
          <button type="button" onClick={() => setZoom(v => !v)} aria-pressed={zoom}>{zoom ? <ZoomOut size={18}/> : <ZoomIn size={18}/>} {zoom ? 'Fit' : 'Zoom'}</button>
          <a href={certificate.assetPath} target="_blank" rel="noreferrer">Full size <ExternalLink size={15}/></a>
          <button type="button" onClick={onNext} aria-label="Next certificate">Next <ChevronRight size={18}/></button>
        </footer>
      </div>}
    </dialog>
  );
}
