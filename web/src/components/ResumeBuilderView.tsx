import { ChangeEvent, useRef, useState } from 'react';
import {
  Printer,
  Download,
  Upload,
  Plus,
  Trash2,
  RotateCcw,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import {
  StructuredResume,
  createEmptyResume,
  serializeResumeToText,
} from '../lib/builderTypes';
import { SAMPLE_STRUCTURED_RESUME } from '../data/presets';

interface ResumeBuilderViewProps {
  resume: StructuredResume;
  onChange: (next: StructuredResume) => void;
  onAnalyzeBuiltResume: (serializedText: string) => void;
}

type BuilderSection = 'contact' | 'summary' | 'skills' | 'experience' | 'projects' | 'education';

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function ResumeBuilderView({
  resume,
  onChange,
  onAnalyzeBuiltResume,
}: ResumeBuilderViewProps) {
  const [section, setSection] = useState<BuilderSection>('contact');
  const [importError, setImportError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 2200);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeName = (resume.contact.fullName || 'resumefit-resume')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    link.download = `${safeName}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    flashStatus('JSON exported.');
  };

  const handleImportJson = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setImportError(null);
    try {
      const raw = await file.text();
      const parsed = JSON.parse(raw) as Partial<StructuredResume>;
      if (!parsed || typeof parsed !== 'object' || !parsed.contact) {
        throw new Error('Invalid ResumeFit JSON schema.');
      }
      onChange({
        ...createEmptyResume(),
        ...parsed,
        contact: {
          ...createEmptyResume().contact,
          ...parsed.contact,
        },
        experience: Array.isArray(parsed.experience) ? parsed.experience : [],
        projects: Array.isArray(parsed.projects) ? parsed.projects : [],
        education: Array.isArray(parsed.education) ? parsed.education : [],
        skills: Array.isArray(parsed.skills) ? parsed.skills : [],
      });
      flashStatus('JSON imported.');
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Unable to import JSON.');
    }
  };

  const navTabs: { id: BuilderSection; label: string }[] = [
    { id: 'contact', label: 'Contact' },
    { id: 'summary', label: 'Summary' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
  ];

  const inputClass =
    'mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none';

  return (
    <div className="mx-auto max-w-[1360px] px-4 pb-20 pt-10 sm:px-8 sm:pt-14">
      {/* Toolbar */}
      <section className="no-print border-b border-hairline pb-7">
        <p className="eyebrow">03 — Single-Column ATS Resume Builder</p>
        <div className="mt-3 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-display text-[32px] font-bold leading-[1.06] tracking-heading text-ink sm:text-[44px]">
              Build cleanly for Workday, Greenhouse &amp; Lever.
            </h1>
            <p className="mt-2.5 max-w-2xl text-[14.5px] text-ink-body">
              Auto-saved locally via <span className="font-mono text-[12px]">localStorage</span>.
              Export or import structured JSON, inspect the ATS live preview, or print straight to
              A4 PDF.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => void handleImportJson(e)}
            />
            <button
              type="button"
              onClick={() => onChange(SAMPLE_STRUCTURED_RESUME)}
              className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3 py-2 font-mono text-[10.5px] uppercase tracking-eyebrow text-ink hover:border-accent hover:text-accent"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Sample
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3 py-2 font-mono text-[10.5px] uppercase tracking-eyebrow text-ink hover:border-ink"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3 py-2 font-mono text-[10.5px] uppercase tracking-eyebrow text-ink hover:border-ink"
            >
              <Upload className="h-3.5 w-3.5" />
              Import JSON
            </button>
            <button
              type="button"
              onClick={() => onChange(createEmptyResume())}
              className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3 py-2 font-mono text-[10.5px] uppercase tracking-eyebrow text-ink-muted hover:border-ink hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button
              type="button"
              onClick={() => onAnalyzeBuiltResume(serializeResumeToText(resume))}
              className="inline-flex items-center gap-1.5 border border-ink bg-ink px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-eyebrow text-surface hover:border-accent hover:bg-accent"
            >
              Analyze Draft
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 border border-accent bg-accent px-4 py-2 font-mono text-[10.5px] font-medium uppercase tracking-eyebrow text-surface hover:border-ink hover:bg-ink"
            >
              <Printer className="h-3.5 w-3.5" />
              Print A4 PDF
            </button>
          </div>
        </div>
        {(statusMessage || importError) && (
          <p className="mt-3 font-mono text-[11px] text-accent">
            {importError || statusMessage}
          </p>
        )}
      </section>

      <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-12">
        {/* Left: Structured Form Editor */}
        <section className="no-print border border-hairline bg-surface xl:col-span-5">
          <div className="flex flex-wrap gap-px border-b border-hairline bg-hairline">
            {navTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSection(t.id)}
                className={`flex-1 whitespace-nowrap px-3 py-2.5 font-mono text-[10px] uppercase tracking-eyebrow transition-colors ${
                  section === t.id
                    ? 'bg-accent text-surface'
                    : 'bg-canvas text-ink-muted hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-6">
            {section === 'contact' && (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {(
                  [
                    ['fullName', 'Full Name', 'Aarav Mehta', 'sm:col-span-2'],
                    ['headline', 'Target Headline', 'AI & Full-Stack Software Engineer', 'sm:col-span-2'],
                    ['email', 'Email', 'name@example.com', ''],
                    ['phone', 'Phone', '+91 98201 44512', ''],
                    ['location', 'Location', 'Bengaluru, India', ''],
                    ['linkedin', 'LinkedIn', 'linkedin.com/in/handle', ''],
                    ['github', 'GitHub', 'github.com/handle', ''],
                    ['portfolio', 'Portfolio', 'yoursite.dev', ''],
                  ] as const
                ).map(([field, label, placeholder, span]) => (
                  <div key={field} className={span}>
                    <label htmlFor={`contact-${field}`} className="eyebrow text-[10px]">
                      {label}
                    </label>
                    <input
                      id={`contact-${field}`}
                      type="text"
                      value={resume.contact[field]}
                      placeholder={placeholder}
                      onChange={(e) =>
                        onChange({
                          ...resume,
                          contact: { ...resume.contact, [field]: e.target.value },
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
            )}

            {section === 'summary' && (
              <div>
                <label htmlFor="builder-summary" className="eyebrow text-[10px]">
                  Executive Summary (2–3 concise sentences)
                </label>
                <textarea
                  id="builder-summary"
                  rows={6}
                  value={resume.summary}
                  onChange={(e) => onChange({ ...resume, summary: e.target.value })}
                  placeholder="Summarize core domain expertise, target scale, and measurable engineering outcomes..."
                  className={inputClass}
                />
              </div>
            )}

            {section === 'skills' && (
              <div className="space-y-4">
                {resume.skills.map((group, idx) => (
                  <div key={group.id} className="border border-hairline bg-canvas p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="eyebrow text-[10px]">Group 0{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...resume,
                            skills: resume.skills.filter((s) => s.id !== group.id),
                          })
                        }
                        className="text-ink-muted hover:text-ink"
                        aria-label="Remove skill group"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={group.category}
                      placeholder="Category (e.g., Languages)"
                      onChange={(e) =>
                        onChange({
                          ...resume,
                          skills: resume.skills.map((s) =>
                            s.id === group.id ? { ...s, category: e.target.value } : s
                          ),
                        })
                      }
                      className={`${inputClass} bg-surface`}
                    />
                    <input
                      type="text"
                      value={group.items}
                      placeholder="Python, TypeScript, SQL, FastAPI..."
                      onChange={(e) =>
                        onChange({
                          ...resume,
                          skills: resume.skills.map((s) =>
                            s.id === group.id ? { ...s, items: e.target.value } : s
                          ),
                        })
                      }
                      className={`${inputClass} bg-surface`}
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...resume,
                      skills: [
                        ...resume.skills,
                        { id: makeId('skill'), category: '', items: '' },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 border border-dashed border-hairline px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-eyebrow text-ink hover:border-accent hover:text-accent"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Skill Group
                </button>
              </div>
            )}

            {section === 'experience' && (
              <div className="space-y-5">
                {resume.experience.map((exp, idx) => (
                  <div key={exp.id} className="space-y-3 border border-hairline bg-canvas p-4">
                    <div className="flex items-center justify-between">
                      <span className="eyebrow text-[10px]">Role 0{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...resume,
                            experience: resume.experience.filter((e) => e.id !== exp.id),
                          })
                        }
                        className="text-ink-muted hover:text-ink"
                        aria-label="Remove experience"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <input
                        type="text"
                        value={exp.role}
                        placeholder="Role Title"
                        onChange={(e) =>
                          onChange({
                            ...resume,
                            experience: resume.experience.map((x) =>
                              x.id === exp.id ? { ...x, role: e.target.value } : x
                            ),
                          })
                        }
                        className={`${inputClass} mt-0 bg-surface`}
                      />
                      <input
                        type="text"
                        value={exp.company}
                        placeholder="Company"
                        onChange={(e) =>
                          onChange({
                            ...resume,
                            experience: resume.experience.map((x) =>
                              x.id === exp.id ? { ...x, company: e.target.value } : x
                            ),
                          })
                        }
                        className={`${inputClass} mt-0 bg-surface`}
                      />
                      <input
                        type="text"
                        value={exp.location}
                        placeholder="Location"
                        onChange={(e) =>
                          onChange({
                            ...resume,
                            experience: resume.experience.map((x) =>
                              x.id === exp.id ? { ...x, location: e.target.value } : x
                            ),
                          })
                        }
                        className={`${inputClass} mt-0 bg-surface`}
                      />
                      <input
                        type="text"
                        value={exp.period}
                        placeholder="Jun 2024 – Present"
                        onChange={(e) =>
                          onChange({
                            ...resume,
                            experience: resume.experience.map((x) =>
                              x.id === exp.id ? { ...x, period: e.target.value } : x
                            ),
                          })
                        }
                        className={`${inputClass} mt-0 bg-surface`}
                      />
                    </div>
                    <div className="space-y-2 pt-1">
                      <span className="eyebrow block text-[10px]">Impact Bullets</span>
                      {exp.bullets.map((bullet, bIdx) => (
                        <div key={`${exp.id}-b-${bIdx}`} className="flex gap-2">
                          <textarea
                            rows={2}
                            value={bullet}
                            placeholder="Accomplished [X] as measured by [Y], by doing [Z]..."
                            onChange={(e) =>
                              onChange({
                                ...resume,
                                experience: resume.experience.map((x) =>
                                  x.id === exp.id
                                    ? {
                                        ...x,
                                        bullets: x.bullets.map((b, i) =>
                                          i === bIdx ? e.target.value : b
                                        ),
                                      }
                                    : x
                                ),
                              })
                            }
                            className={`${inputClass} mt-0 bg-surface`}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              onChange({
                                ...resume,
                                experience: resume.experience.map((x) =>
                                  x.id === exp.id
                                    ? { ...x, bullets: x.bullets.filter((_, i) => i !== bIdx) }
                                    : x
                                ),
                              })
                            }
                            className="shrink-0 self-start border border-hairline bg-surface p-2 text-ink-muted hover:text-ink"
                            aria-label="Remove bullet"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...resume,
                            experience: resume.experience.map((x) =>
                              x.id === exp.id ? { ...x, bullets: [...x.bullets, ''] } : x
                            ),
                          })
                        }
                        className="font-mono text-[10px] uppercase tracking-eyebrow text-accent hover:text-ink"
                      >
                        + Add Bullet
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...resume,
                      experience: [
                        ...resume.experience,
                        {
                          id: makeId('exp'),
                          role: '',
                          company: '',
                          location: '',
                          period: '',
                          bullets: [''],
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 border border-dashed border-hairline px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-eyebrow text-ink hover:border-accent hover:text-accent"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Experience
                </button>
              </div>
            )}

            {section === 'projects' && (
              <div className="space-y-5">
                {resume.projects.map((proj, idx) => (
                  <div key={proj.id} className="space-y-3 border border-hairline bg-canvas p-4">
                    <div className="flex items-center justify-between">
                      <span className="eyebrow text-[10px]">Project 0{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...resume,
                            projects: resume.projects.filter((p) => p.id !== proj.id),
                          })
                        }
                        className="text-ink-muted hover:text-ink"
                        aria-label="Remove project"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={proj.name}
                      placeholder="Project Name"
                      onChange={(e) =>
                        onChange({
                          ...resume,
                          projects: resume.projects.map((p) =>
                            p.id === proj.id ? { ...p, name: e.target.value } : p
                          ),
                        })
                      }
                      className={`${inputClass} mt-0 bg-surface`}
                    />
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <input
                        type="text"
                        value={proj.techStack}
                        placeholder="TypeScript, React, FastAPI"
                        onChange={(e) =>
                          onChange({
                            ...resume,
                            projects: resume.projects.map((p) =>
                              p.id === proj.id ? { ...p, techStack: e.target.value } : p
                            ),
                          })
                        }
                        className={`${inputClass} mt-0 bg-surface`}
                      />
                      <input
                        type="text"
                        value={proj.link}
                        placeholder="github.com/..."
                        onChange={(e) =>
                          onChange({
                            ...resume,
                            projects: resume.projects.map((p) =>
                              p.id === proj.id ? { ...p, link: e.target.value } : p
                            ),
                          })
                        }
                        className={`${inputClass} mt-0 bg-surface`}
                      />
                    </div>
                    <div className="space-y-2">
                      {proj.bullets.map((bullet, bIdx) => (
                        <div key={`${proj.id}-b-${bIdx}`} className="flex gap-2">
                          <textarea
                            rows={2}
                            value={bullet}
                            placeholder="Describe architecture & quantified outcome..."
                            onChange={(e) =>
                              onChange({
                                ...resume,
                                projects: resume.projects.map((p) =>
                                  p.id === proj.id
                                    ? {
                                        ...p,
                                        bullets: p.bullets.map((b, i) =>
                                          i === bIdx ? e.target.value : b
                                        ),
                                      }
                                    : p
                                ),
                              })
                            }
                            className={`${inputClass} mt-0 bg-surface`}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              onChange({
                                ...resume,
                                projects: resume.projects.map((p) =>
                                  p.id === proj.id
                                    ? { ...p, bullets: p.bullets.filter((_, i) => i !== bIdx) }
                                    : p
                                ),
                              })
                            }
                            className="shrink-0 self-start border border-hairline bg-surface p-2 text-ink-muted hover:text-ink"
                            aria-label="Remove bullet"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...resume,
                            projects: resume.projects.map((p) =>
                              p.id === proj.id ? { ...p, bullets: [...p.bullets, ''] } : p
                            ),
                          })
                        }
                        className="font-mono text-[10px] uppercase tracking-eyebrow text-accent hover:text-ink"
                      >
                        + Add Bullet
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...resume,
                      projects: [
                        ...resume.projects,
                        {
                          id: makeId('proj'),
                          name: '',
                          techStack: '',
                          link: '',
                          bullets: [''],
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 border border-dashed border-hairline px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-eyebrow text-ink hover:border-accent hover:text-accent"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Project
                </button>
              </div>
            )}

            {section === 'education' && (
              <div className="space-y-4">
                {resume.education.map((edu, idx) => (
                  <div key={edu.id} className="space-y-2.5 border border-hairline bg-canvas p-4">
                    <div className="flex items-center justify-between">
                      <span className="eyebrow text-[10px]">Entry 0{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...resume,
                            education: resume.education.filter((e) => e.id !== edu.id),
                          })
                        }
                        className="text-ink-muted hover:text-ink"
                        aria-label="Remove education"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={edu.degree}
                      placeholder="Degree / Program"
                      onChange={(e) =>
                        onChange({
                          ...resume,
                          education: resume.education.map((x) =>
                            x.id === edu.id ? { ...x, degree: e.target.value } : x
                          ),
                        })
                      }
                      className={`${inputClass} mt-0 bg-surface`}
                    />
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <input
                        type="text"
                        value={edu.institution}
                        placeholder="Institution"
                        onChange={(e) =>
                          onChange({
                            ...resume,
                            education: resume.education.map((x) =>
                              x.id === edu.id ? { ...x, institution: e.target.value } : x
                            ),
                          })
                        }
                        className={`${inputClass} mt-0 bg-surface`}
                      />
                      <input
                        type="text"
                        value={edu.period}
                        placeholder="2021 – 2025"
                        onChange={(e) =>
                          onChange({
                            ...resume,
                            education: resume.education.map((x) =>
                              x.id === edu.id ? { ...x, period: e.target.value } : x
                            ),
                          })
                        }
                        className={`${inputClass} mt-0 bg-surface`}
                      />
                    </div>
                    <input
                      type="text"
                      value={edu.details}
                      placeholder="CGPA, honors, relevant coursework..."
                      onChange={(e) =>
                        onChange({
                          ...resume,
                          education: resume.education.map((x) =>
                            x.id === edu.id ? { ...x, details: e.target.value } : x
                          ),
                        })
                      }
                      className={`${inputClass} mt-0 bg-surface`}
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...resume,
                      education: [
                        ...resume.education,
                        { id: makeId('edu'), degree: '', institution: '', period: '', details: '' },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 border border-dashed border-hairline px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-eyebrow text-ink hover:border-accent hover:text-accent"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Education
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Right: Single-Column ATS-Compliant Live Preview (Print Target) */}
        <section className="print-only-container xl:col-span-7">
          <div className="no-print mb-3 flex items-center justify-between">
            <p className="eyebrow">Live Single-Column ATS Preview (A4)</p>
            <span className="font-mono text-[10px] uppercase tracking-eyebrow text-ink-muted">
              No tables · No multi-column traps
            </span>
          </div>

          <article className="print-resume-sheet min-h-[760px] border border-hairline bg-surface p-7 text-ink sm:p-10">
            {/* Header */}
            <header className="border-b border-ink pb-4">
              <h2 className="font-display text-[28px] font-bold leading-tight tracking-heading text-ink">
                {resume.contact.fullName || 'Your Name'}
              </h2>
              {resume.contact.headline && (
                <p className="mt-1 text-[14px] font-medium text-ink-body">
                  {resume.contact.headline}
                </p>
              )}
              <p className="mt-2.5 flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[11px] text-ink-body">
                {[
                  resume.contact.email,
                  resume.contact.phone,
                  resume.contact.location,
                  resume.contact.linkedin,
                  resume.contact.github,
                  resume.contact.portfolio,
                ]
                  .filter(Boolean)
                  .join('  ·  ')}
              </p>
            </header>

            {/* Summary */}
            {resume.summary.trim() && (
              <section className="mt-5 print-avoid-break">
                <h3 className="border-b border-hairline pb-1 font-mono text-[10.5px] font-semibold uppercase tracking-eyebrow text-ink">
                  Summary
                </h3>
                <p className="mt-2 text-[13px] leading-[1.55] text-ink-body">{resume.summary}</p>
              </section>
            )}

            {/* Skills */}
            {resume.skills.some((s) => s.category.trim() || s.items.trim()) && (
              <section className="mt-5 print-avoid-break">
                <h3 className="border-b border-hairline pb-1 font-mono text-[10.5px] font-semibold uppercase tracking-eyebrow text-ink">
                  Technical Skills
                </h3>
                <div className="mt-2 space-y-1.5 text-[12.5px] leading-relaxed">
                  {resume.skills
                    .filter((s) => s.category.trim() || s.items.trim())
                    .map((g) => (
                      <p key={g.id}>
                        <strong className="font-semibold text-ink">{g.category}: </strong>
                        <span className="text-ink-body">{g.items}</span>
                      </p>
                    ))}
                </div>
              </section>
            )}

            {/* Experience */}
            {resume.experience.some((e) => e.role.trim() || e.company.trim()) && (
              <section className="mt-5">
                <h3 className="border-b border-hairline pb-1 font-mono text-[10.5px] font-semibold uppercase tracking-eyebrow text-ink">
                  Experience
                </h3>
                <div className="mt-2.5 space-y-4">
                  {resume.experience
                    .filter((e) => e.role.trim() || e.company.trim())
                    .map((exp) => (
                      <div key={exp.id} className="print-avoid-break">
                        <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                          <div className="text-[13.5px]">
                            <strong className="font-semibold text-ink">{exp.role}</strong>
                            {exp.company && (
                              <span className="text-ink-body"> — {exp.company}</span>
                            )}
                            {exp.location && (
                              <span className="text-ink-muted">, {exp.location}</span>
                            )}
                          </div>
                          <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                            {exp.period}
                          </span>
                        </div>
                        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[12.5px] leading-[1.52] text-ink-body">
                          {exp.bullets
                            .filter((b) => b.trim())
                            .map((b, i) => (
                              <li key={`${exp.id}-p-${i}`}>{b}</li>
                            ))}
                        </ul>
                      </div>
                    ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {resume.projects.some((p) => p.name.trim()) && (
              <section className="mt-5">
                <h3 className="border-b border-hairline pb-1 font-mono text-[10.5px] font-semibold uppercase tracking-eyebrow text-ink">
                  Projects
                </h3>
                <div className="mt-2.5 space-y-3.5">
                  {resume.projects
                    .filter((p) => p.name.trim())
                    .map((proj) => (
                      <div key={proj.id} className="print-avoid-break">
                        <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                          <div className="text-[13.5px]">
                            <strong className="font-semibold text-ink">{proj.name}</strong>
                            {proj.techStack && (
                              <span className="text-ink-muted"> · {proj.techStack}</span>
                            )}
                          </div>
                          {proj.link && (
                            <span className="shrink-0 font-mono text-[10.5px] text-ink-muted">
                              {proj.link}
                            </span>
                          )}
                        </div>
                        <ul className="mt-1 list-disc space-y-1 pl-4 text-[12.5px] leading-[1.52] text-ink-body">
                          {proj.bullets
                            .filter((b) => b.trim())
                            .map((b, i) => (
                              <li key={`${proj.id}-p-${i}`}>{b}</li>
                            ))}
                        </ul>
                      </div>
                    ))}
                </div>
              </section>
            )}

            {/* Education */}
            {resume.education.some((e) => e.degree.trim() || e.institution.trim()) && (
              <section className="mt-5 print-avoid-break">
                <h3 className="border-b border-hairline pb-1 font-mono text-[10.5px] font-semibold uppercase tracking-eyebrow text-ink">
                  Education
                </h3>
                <div className="mt-2.5 space-y-2.5">
                  {resume.education
                    .filter((e) => e.degree.trim() || e.institution.trim())
                    .map((edu) => (
                      <div key={edu.id}>
                        <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                          <div className="text-[13.5px]">
                            <strong className="font-semibold text-ink">{edu.degree}</strong>
                            {edu.institution && (
                              <span className="text-ink-body"> — {edu.institution}</span>
                            )}
                          </div>
                          <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                            {edu.period}
                          </span>
                        </div>
                        {edu.details && (
                          <p className="mt-0.5 text-[12px] text-ink-muted">{edu.details}</p>
                        )}
                      </div>
                    ))}
                </div>
              </section>
            )}
          </article>
        </section>
      </div>
    </div>
  );
}
