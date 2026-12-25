import { useRef, useState } from 'react';
import {
  Upload,
  FileText,
  ArrowRight,
  Check,
  Minus,
  AlertCircle,
  Loader2,
  Trash2,
} from 'lucide-react';
import { AtsAnalysisResult, KeywordBucket } from '../lib/atsEngine';
import { parseResumeFile } from '../lib/pdfParser';
import { ROLE_PRESETS } from '../data/presets';
import { ScoreGauge } from './ScoreGauge';

interface AnalyzerViewProps {
  resumeText: string;
  onResumeTextChange: (text: string) => void;
  jdText: string;
  onJdTextChange: (text: string) => void;
  selectedPresetId: string;
  onSelectPreset: (presetId: string) => void;
  uploadedFileName: string | null;
  onUploadedFileNameChange: (name: string | null) => void;
  analysis: AtsAnalysisResult;
  onOpenRewriter: () => void;
  onLoadSample: () => void;
}

const BUCKET_META: { key: keyof KeywordBucket; label: string }[] = [
  { key: 'hardSkills', label: 'Hard Skills & Frameworks' },
  { key: 'toolsCloud', label: 'Tools & Cloud Infra' },
  { key: 'softSkills', label: 'Soft Skills & Leadership' },
  { key: 'actionVerbs', label: 'Action Verbs' },
];

export function AnalyzerView({
  resumeText,
  onResumeTextChange,
  jdText,
  onJdTextChange,
  selectedPresetId,
  onSelectPreset,
  uploadedFileName,
  onUploadedFileNameChange,
  analysis,
  onOpenRewriter,
  onLoadSample,
}: AnalyzerViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parseInfo, setParseInfo] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setIsParsing(true);
    setParseError(null);
    setParseInfo(null);
    try {
      const parsed = await parseResumeFile(file);
      onResumeTextChange(parsed.text);
      onUploadedFileNameChange(parsed.fileName);
      setParseInfo(
        `Extracted ${parsed.text.split(/\s+/).length} words from ${parsed.pageCount} page(s) locally.`
      );
    } catch (err) {
      setParseError(err instanceof Error ? err.message : 'Could not read this file.');
    } finally {
      setIsParsing(false);
    }
  };

  const hasContent = resumeText.trim().length > 0;
  const needsWorkBullets = analysis.bullets.filter((b) => b.status === 'needs-work').length;

  return (
    <div className="mx-auto max-w-[1360px] px-4 pb-20 pt-10 sm:px-8 sm:pt-14">
      {/* Hero */}
      <section className="border-b border-hairline pb-10 sm:pb-12">
        <p className="eyebrow">01 — Multi-Factor Fitment Engine</p>
        <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="font-display text-[32px] font-bold leading-[1.06] tracking-heading text-ink sm:text-[48px] lg:text-[56px]">
              Measure how cleanly your resume survives screening.
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-body sm:text-[17px]">
              Client-side PDF parsing, n-gram TF-IDF keyword matching, weak-verb auditing, and
              transparent sub-score math—running strictly in your browser with zero uploads.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <div className="bg-accent-tint px-4 py-2.5">
              <span className="font-mono text-[11px] font-medium uppercase tracking-eyebrow text-accent">
                100% Local Parsing · Zero Storage
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Input Workspace */}
      <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {/* Left: Resume Upload / Paste */}
        <div className="flex flex-col border border-hairline bg-surface p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
            <div>
              <p className="eyebrow">Input A</p>
              <h2 className="mt-1 font-display text-[22px] font-semibold tracking-heading text-ink">
                Candidate Resume
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {hasContent && (
                <button
                  type="button"
                  onClick={() => {
                    onResumeTextChange('');
                    onUploadedFileNameChange(null);
                    setParseInfo(null);
                    setParseError(null);
                  }}
                  className="inline-flex items-center gap-1.5 border border-hairline px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-eyebrow text-ink-muted transition-colors hover:border-ink hover:text-ink"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onLoadSample}
                className="border border-hairline px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-eyebrow text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Sample Resume
              </button>
            </div>
          </div>

          {/* Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const file = e.dataTransfer.files?.[0];
              if (file) void handleFile(file);
            }}
            className={`mt-5 flex flex-col items-center justify-center border border-dashed px-4 py-6 text-center transition-colors ${
              isDragging
                ? 'border-accent bg-accent-tint/50'
                : 'border-hairline bg-canvas hover:border-ink-muted'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.txt,.md,application/pdf,text/plain"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleFile(file);
                e.target.value = '';
              }}
            />
            {isParsing ? (
              <div className="flex items-center gap-2 text-accent">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="font-mono text-[11px] uppercase tracking-eyebrow">
                  Parsing PDF locally...
                </span>
              </div>
            ) : (
              <>
                <Upload className="h-5 w-5 text-ink-muted" strokeWidth={1.6} />
                <p className="mt-2.5 text-[14px] text-ink">
                  Drop a <span className="font-medium">.pdf</span> or{' '}
                  <span className="font-medium">.txt</span> resume, or{' '}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="font-medium text-accent underline underline-offset-4 hover:text-ink"
                  >
                    browse files
                  </button>
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-eyebrow text-ink-muted">
                  pdf.js client worker · max 10 mb
                </p>
              </>
            )}
          </div>

          {uploadedFileName && !parseError && (
            <div className="mt-3 flex items-center gap-2 border border-hairline bg-canvas px-3 py-2">
              <FileText className="h-3.5 w-3.5 shrink-0 text-accent" />
              <span className="truncate font-mono text-[11px] text-ink">{uploadedFileName}</span>
              {parseInfo && (
                <span className="ml-auto hidden text-[11px] text-ink-muted sm:inline">
                  {parseInfo}
                </span>
              )}
            </div>
          )}

          {parseError && (
            <div className="mt-3 flex items-start gap-2 border border-ink bg-canvas px-3 py-2.5 text-[13px] text-ink">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
              <span>{parseError}</span>
            </div>
          )}

          <label htmlFor="resume-textarea" className="eyebrow mt-5 block">
            Or Paste / Edit Extracted Text
          </label>
          <textarea
            id="resume-textarea"
            value={resumeText}
            onChange={(e) => {
              onResumeTextChange(e.target.value);
              if (uploadedFileName) onUploadedFileNameChange(null);
            }}
            placeholder="Paste your full resume text here (include section headings like SUMMARY, SKILLS, EXPERIENCE, PROJECTS, EDUCATION)..."
            rows={12}
            className="mt-2 w-full resize-y border border-hairline bg-canvas p-3.5 text-[13.5px] leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
          />
        </div>

        {/* Right: Target Job Description & Presets */}
        <div className="flex flex-col border border-hairline bg-surface p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
            <div>
              <p className="eyebrow">Input B</p>
              <h2 className="mt-1 font-display text-[22px] font-semibold tracking-heading text-ink">
                Target Job Description
              </h2>
            </div>
            {jdText && (
              <button
                type="button"
                onClick={() => {
                  onJdTextChange('');
                  onSelectPreset('');
                }}
                className="inline-flex items-center gap-1.5 border border-hairline px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-eyebrow text-ink-muted transition-colors hover:border-ink hover:text-ink"
              >
                <Trash2 className="h-3 w-3" />
                Clear
              </button>
            )}
          </div>

          <p className="eyebrow mt-5">Role Presets</p>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {ROLE_PRESETS.map((preset) => {
              const active = selectedPresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    onSelectPreset(preset.id);
                    onJdTextChange(preset.description);
                  }}
                  className={`border px-3.5 py-3 text-left transition-colors ${
                    active
                      ? 'border-accent bg-accent-tint'
                      : 'border-hairline bg-canvas hover:border-ink-muted'
                  }`}
                >
                  <div
                    className={`font-display text-[15px] font-semibold tracking-heading ${
                      active ? 'text-accent' : 'text-ink'
                    }`}
                  >
                    {preset.title}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] uppercase tracking-eyebrow text-ink-muted">
                    {preset.level}
                  </div>
                </button>
              );
            })}
          </div>

          <label htmlFor="jd-textarea" className="eyebrow mt-5 block">
            Custom Job Description
          </label>
          <textarea
            id="jd-textarea"
            value={jdText}
            onChange={(e) => {
              onJdTextChange(e.target.value);
              onSelectPreset('');
            }}
            placeholder="Paste any role description to run n-gram (1–3 gram) TF-IDF weighted matching..."
            rows={12}
            className="mt-2 w-full flex-1 resize-y border border-hairline bg-canvas p-3.5 text-[13.5px] leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
          />
        </div>
      </section>

      {/* Results Dashboard */}
      {!hasContent ? (
        <section className="mt-10 border border-hairline bg-surface p-8 text-center sm:p-12">
          <p className="eyebrow">Awaiting Input</p>
          <h2 className="mt-3 font-display text-[26px] font-semibold tracking-heading text-ink">
            Upload a resume or load the sample to compute your ATS readout.
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-[14.5px] text-ink-body">
            The sample includes realistic weak bullets and missing JD terms so you can test both
            gap analysis and live score recalculation in the XYZ Bullet Rewriter.
          </p>
          <button
            type="button"
            onClick={onLoadSample}
            className="mt-6 inline-flex items-center gap-2 border border-accent bg-accent px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-eyebrow text-surface transition-colors hover:border-ink hover:bg-ink"
          >
            Load Sample Resume &amp; JD
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </section>
      ) : (
        <div className="mt-12 space-y-8">
          {/* Score Overview */}
          <section className="border border-hairline bg-surface p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="flex flex-col items-center gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-center lg:col-span-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
                <ScoreGauge score={analysis.compositeScore} size={152} />
                <div className="text-center sm:text-left">
                  <p className="eyebrow">Composite ATS Score</p>
                  <div className="mt-2 inline-block bg-accent-tint px-3 py-1">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-eyebrow text-accent">
                      {analysis.verdict}
                    </span>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-body">
                    Weighted from Keyword Fit (40%), Section Architecture (20%), Quantified Impact
                    &amp; Verbs (20%), and Formatting Compliance (20%).
                  </p>
                  {needsWorkBullets > 0 && (
                    <button
                      type="button"
                      onClick={onOpenRewriter}
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-eyebrow text-accent hover:text-ink"
                    >
                      Rewrite {needsWorkBullets} flagged bullet{needsWorkBullets === 1 ? '' : 's'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-5 lg:col-span-7 lg:pl-2">
                {analysis.subScores.map((sub) => (
                  <div key={sub.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-[16px] font-semibold tracking-heading text-ink">
                          {sub.label}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-eyebrow text-ink-muted">
                          {sub.weight}% weight
                        </span>
                      </div>
                      <span className="mono-metric text-[15px] font-semibold text-ink">
                        {sub.score}
                        <span className="text-ink-muted">/100</span>
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-hairline">
                      <div
                        className="h-full bg-accent transition-all duration-300"
                        style={{ width: `${sub.score}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-[12.5px] text-ink-muted">{sub.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Telemetry Row */}
            <div className="mt-8 grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: 'Word Count', value: analysis.metrics.wordCount },
                { label: 'Est. Pages', value: analysis.metrics.estimatedPages },
                { label: 'Bullets Parsed', value: analysis.metrics.bulletCount },
                {
                  label: 'Metric Density',
                  value: `${analysis.metrics.metricDensityPct}%`,
                },
                { label: 'Strong Verbs', value: analysis.metrics.strongVerbCount },
                { label: 'Weak Phrases', value: analysis.metrics.weakVerbCount },
              ].map((stat) => (
                <div key={stat.label} className="bg-canvas px-4 py-3.5">
                  <div className="eyebrow text-[10px]">{stat.label}</div>
                  <div className="mono-metric mt-1 font-display text-[22px] font-semibold tracking-heading text-ink">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Keyword Gap Matrix */}
          <section className="border border-hairline bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-5">
              <div>
                <p className="eyebrow">02 — Semantic Keyword Gap Matrix</p>
                <h2 className="mt-1.5 font-display text-[26px] font-semibold tracking-heading text-ink">
                  N-Gram &amp; TF-IDF Categorized Coverage
                </h2>
              </div>
              {jdText.trim() && (
                <div className="mono-metric text-[12px] text-ink-muted">
                  Weighted coverage:{' '}
                  <span className="font-semibold text-accent">
                    {analysis.weightedMatchCount}
                  </span>{' '}
                  / {analysis.weightedTotalCount}
                </div>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {BUCKET_META.map(({ key, label }) => {
                const matched = analysis.matchedKeywords[key];
                const missing = analysis.missingKeywords[key];
                return (
                  <div key={key} className="border border-hairline bg-canvas p-5">
                    <div className="flex items-center justify-between gap-2 border-b border-hairline pb-3">
                      <h3 className="font-display text-[17px] font-semibold tracking-heading text-ink">
                        {label}
                      </h3>
                      <span className="mono-metric text-[11px] text-ink-muted">
                        {matched.length} matched
                        {jdText.trim() ? ` · ${missing.length} missing` : ''}
                      </span>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div>
                        <p className="eyebrow text-[10px]">Matched</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {matched.length > 0 ? (
                            matched.map((term) => (
                              <span
                                key={`m-${key}-${term}`}
                                className="border border-accent/30 bg-accent-tint px-2.5 py-1 font-mono text-[11px] text-accent"
                              >
                                {term}
                              </span>
                            ))
                          ) : (
                            <span className="text-[12.5px] text-ink-muted">None detected yet.</span>
                          )}
                        </div>
                      </div>

                      {jdText.trim() && (
                        <div>
                          <p className="eyebrow text-[10px]">Missing from Resume</p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {missing.length > 0 ? (
                              missing.map((term) => (
                                <span
                                  key={`x-${key}-${term}`}
                                  className="border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-ink"
                                >
                                  {term}
                                </span>
                              ))
                            ) : (
                              <span className="text-[12.5px] text-ink-muted">
                                Full coverage for this category.
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section Architecture & Diagnostics */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Sections & Contact */}
            <div className="border border-hairline bg-surface p-6 sm:p-7 lg:col-span-4">
              <p className="eyebrow">03 — Structure Check</p>
              <h2 className="mt-1.5 font-display text-[22px] font-semibold tracking-heading text-ink">
                Section Architecture
              </h2>
              <ul className="mt-5 divide-y divide-hairline border-t border-b border-hairline">
                {analysis.sections.map((sec) => (
                  <li key={sec.id} className="flex items-center justify-between py-3">
                    <span className="text-[14px] text-ink">{sec.label}</span>
                    {sec.found ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-eyebrow text-accent">
                        <Check className="h-3.5 w-3.5" />
                        Present
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-eyebrow text-ink-muted">
                        <Minus className="h-3.5 w-3.5" />
                        Missing
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <p className="eyebrow mt-6">Contact Signals</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  { label: 'Email', ok: analysis.contactChecks.email },
                  { label: 'Phone', ok: analysis.contactChecks.phone },
                  { label: 'LinkedIn', ok: analysis.contactChecks.linkedin },
                  { label: 'GitHub', ok: analysis.contactChecks.github },
                ].map((c) => (
                  <div
                    key={c.label}
                    className={`flex items-center justify-between border px-3 py-2 font-mono text-[11px] ${
                      c.ok
                        ? 'border-accent/30 bg-accent-tint text-accent'
                        : 'border-hairline bg-canvas text-ink-muted'
                    }`}
                  >
                    <span>{c.label}</span>
                    <span>{c.ok ? 'OK' : '—'}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Prioritized Actions + Weak Verb Audit */}
            <div className="border border-hairline bg-surface p-6 sm:p-7 lg:col-span-8">
              <p className="eyebrow">04 — Action Plan</p>
              <h2 className="mt-1.5 font-display text-[22px] font-semibold tracking-heading text-ink">
                Prioritized Tailoring Recommendations
              </h2>

              {analysis.suggestions.length > 0 ? (
                <ol className="mt-5 space-y-3">
                  {analysis.suggestions.map((item, idx) => (
                    <li
                      key={item}
                      className="flex gap-3.5 border border-hairline bg-canvas px-4 py-3.5"
                    >
                      <span className="mono-metric mt-0.5 text-[11px] font-semibold text-accent">
                        0{idx + 1}
                      </span>
                      <span className="text-[14px] leading-relaxed text-ink">{item}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-4 border border-hairline bg-canvas p-4 text-[14px] text-ink">
                  Strong alignment across sections, length, and impact metrics. Consider reviewing
                  individual bullets in the Rewrite tab for final polish.
                </p>
              )}

              {analysis.weakPhrases.length > 0 && (
                <div className="mt-7 border-t border-hairline pt-6">
                  <p className="eyebrow">Flagged Passive / Weak Phrases</p>
                  <div className="mt-3 divide-y divide-hairline border border-hairline bg-canvas">
                    {analysis.weakPhrases.map((wp) => (
                      <div
                        key={wp.phrase}
                        className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[12px] font-semibold text-ink">
                            "{wp.phrase}"
                          </span>
                          <span className="mono-metric border border-hairline bg-surface px-1.5 py-0.5 text-[10px] text-ink-muted">
                            {wp.count}×
                          </span>
                        </div>
                        <span className="text-[12.5px] text-ink-body">{wp.suggestion}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
