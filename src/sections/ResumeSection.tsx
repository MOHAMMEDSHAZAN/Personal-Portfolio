import { ArrowUpRight, Download, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal } from '../components/animations/Reveal';

export function ResumeSection() {
  return (
    <section id="resume" className="relative border-t border-midnight-border bg-midnight-secondary/35 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader eyebrow="Recruiter Summary" title="My Resume" subtitle="View or download my actual one-page résumé for software engineering, full-stack development and AI/ML opportunities." />
        </Reveal>
        <div className="resume-exhibition glass-panel rounded-2xl">
          <div className="resume-copy">
            <div className="resume-heading-icon"><FileText size={25} /></div>
            <h3>{PROFILE.name}</h3>
            <p className="resume-qualification">{PROFILE.education.degree}</p>
            <p className="resume-education">{PROFILE.education.college} · {PROFILE.education.cgpa} CGPA (Semester 6) · Expected 2027</p>
            <p className="resume-summary">Final-year Computer Science & Engineering student with a strong foundation in Java, Python, data structures, algorithms and software development. Built full-stack applications with React and FastAPI, and applied machine learning to healthcare and financial analytics.</p>
            <div className="resume-actions">
              <a href={PROFILE.resumePdfPath} target="_blank" rel="noreferrer" className="signature-primary"><FileText size={17} /> View PDF <ArrowUpRight size={15} /></a>
              <a href={PROFILE.resumePdfPath} download="Mohammed_Shazan_Resume.pdf" className="signature-secondary"><Download size={17} /> Download Resume</a>
            </div>
            <div className="resume-summary-grid">
              <div><h4>Core skills</h4><p>Java, Python, C, TypeScript, React, FastAPI, SQL, Machine Learning, Git, DSA</p></div>
              <div><h4>Selected projects</h4><p>AnesthAI SafeDose, TradeSphere, FinTech Payment Analytics</p></div>
              <div><h4>Education</h4><p>B.E. CSE · K. S. Institute of Technology · 9.27 CGPA</p></div>
              <div><h4>Research &amp; achievements</h4><p>NCDTE’26 research paper presentation, TechFusion 2.0 team leadership and professional development.</p></div>
            </div>
            <div className="resume-socials">
              <a href={`mailto:${PROFILE.email}`} aria-label="Email Mohammed Shazan"><Mail size={16} /> Email</a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
            </div>
          </div>
          <figure className="resume-document">
            <a href={PROFILE.resumePdfPath} target="_blank" rel="noreferrer" aria-label="Open original Mohammed Shazan resume PDF">
              <img src={PROFILE.resumePreviewPath} alt="Preview of Mohammed Shazan’s original one-page résumé. Open the PDF for selectable text." width={884} height={1250} loading="lazy" decoding="async" />
            </a>
            <figcaption>Original résumé · PDF · 1 page</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
