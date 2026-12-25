import { useMemo, useState } from 'react';
import { Check, Copy, ArrowRight, RotateCcw } from 'lucide-react';
import {
  AtsAnalysisResult,
  ExtractedBullet,
  SUGGESTED_STRONG_VERBS,
  analyzeResume,
  replaceBulletInResume,
} from '../lib/atsEngine';

interface BulletRewriterViewProps {
  resumeText: string;
  jdText: string;
  analysis: AtsAnalysisResult;
  onApplyBulletRewrite: (updatedResumeText: string) => void;
  onLoadSample: () => void;
}

type FilterMode = 'all' | 'needs-work' | 'strong';

interface DraftFields {
  verb: string;
  x: string;
  y: string;
  z: string;
  custom: string;
  mode: 'xyz' | 'custom';
}

function buildXyzSentence(draft: DraftFields): string {
  if (draft.mode === 'custom') {
    return draft.custom.trim();
  }
  const verb = draft.verb.trim() || 'Engineered';
  const x = draft.x.trim();
  const y = draft.y.trim();
  const z = draft.z.trim();
  if (!x && !y && !z) return '';

  let sentence = x ? `${verb} ${x.replace(/\.$/, '')}` : verb;
  if (y) sentence += `, as measured by ${y.replace(/\.$/, '')}`;
  if (z) sentence += `, by ${z.replace(/^by\s+/i, '').replace(/\.$/, '')}`;
  return `${sentence}.`;
}

export function BulletRewriterView({
  resumeText,
  jdText,
  analysis,
  onApplyBulletRewrite,
  onLoadSample,
}: BulletRewriterViewProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, DraftFields>>({});
  const [appliedCount, setAppliedCount] = useState(0);

  const visibleBullets = useMemo(() => {
    if (filter === 'all') return analysis.bullets;
    return analysis.bullets.filter((b) => b.status === filter);
  }, [analysis.bullets, filter]);

  const activeBullet: ExtractedBullet | null = useMemo(() => {
    if (selectedId) {
      const found = visibleBullets.find((b) => b.id === selectedId);
      if (found) return found;
    }
    return visibleBullets.find((b) => b.status === 'needs-work') || visibleBullets[0] || null;
  }, [selectedId, visibleBullets]);

  const getDraft = (bullet: ExtractedBullet): DraftFields => {
    return (
      drafts[bullet.id] || {
        verb: bullet.suggestedVerbs[0] || 'Engineered',
        x: '',
        y: '',
        z: '',
        custom: bullet.original,
        mode: 'xyz',
      }
    );
  };

  const updateDraft = (bullet: ExtractedBullet, patch: Partial<DraftFields>) => {
    const current = getDraft(bullet);
    setDrafts((prev) => ({
      ...prev,
      [bullet.id]: { ...current, ...patch },
    }));
  };

  const activeDraft = activeBullet ? getDraft(activeBullet) : null;
  const composedText = activeDraft ? buildXyzSentence(activeDraft) : '';

  const projectedAnalysis = useMemo(() => {
    if (!activeBullet || !composedText.trim() || composedText.trim() === activeBullet.original) {
      return null;
    }
    const candidateResume = replaceBulletInResume(
      resumeText,
      activeBullet.lineIndex,
      activeBullet.original,
      composedText
    );
    return analyzeResume(candidateResume, jdText);
  }, [activeBullet, composedText, resumeText, jdText]);

  const delta = projectedAnalysis
    ? projectedAnalysis.compositeScore - analysis.compositeScore
    : 0;

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  };

  if (!resumeText.trim() || analysis.bullets.length === 0) {
    return (
      <div className="mx-auto max-w-[1360px] px-4 pb-20 pt-10 sm:px-8 sm:pt-14">
        <p className="eyebrow">02 — Google XYZ Impact Rewriter</p>
        <h1 className="mt-3 font-display text-[32px] font-bold leading-[1.08] tracking-heading text-ink sm:text-[46px]">
          Rewrite weak bullets with live ATS score feedback.
        </h1>
        <div className="mt-10 border border-hairline bg-surface p-8 text-center sm:p-12">
          <p className="text-[15px] text-ink-body">
            No bullet points extracted yet. Upload or paste a resume on the Analyze tab, or load
            the built-in sample resume to inspect flagged bullets.
          </p>
          <button
            type="button"
            onClick={onLoadSample}
            className="mt-6 inline-flex items-center gap-2 border border-accent bg-accent px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-eyebrow text-surface hover:border-ink hover:bg-ink"
          >
            Load Sample Resume
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  const needsWorkCount = analysis.bullets.filter((b) => b.status === 'needs-work').length;
  const strongCount = analysis.bullets.length - needsWorkCount;

  return (
    <div className="mx-auto max-w-[1360px] px-4 pb-20 pt-10 sm:px-8 sm:pt-14">
      <section className="border-b border-hairline pb-8">
        <p className="eyebrow">02 — Google XYZ Impact Formula</p>
        <div className="mt-3 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="font-display text-[32px] font-bold leading-[1.06] tracking-heading text-ink sm:text-[46px]">
              Turn passive duties into measurable engineering outcomes.
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-body">
              Accomplished <strong className="font-semibold text-ink">[X]</strong> as measured by{' '}
              <strong className="font-semibold text-ink">[Y]</strong>, by doing{' '}
              <strong className="font-semibold text-ink">[Z]</strong>. Every edit recalculates your
              live ATS score before you commit it.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <div className="border border-hairline bg-surface px-4 py-2.5">
              <span className="eyebrow text-[10px]">Current ATS</span>
              <span className="mono-metric ml-2.5 text-[18px] font-bold text-ink">
                {analysis.compositeScore}
              </span>
            </div>
            {appliedCount > 0 && (
              <div className="bg-accent-tint px-4 py-2.5">
                <span className="font-mono text-[11px] font-medium uppercase tracking-eyebrow text-accent">
                  {appliedCount} Applied
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: Bullet List */}
        <section className="lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2 border-b border-hairline pb-4">
            {(
              [
                { id: 'all', label: `All (${analysis.bullets.length})` },
                { id: 'needs-work', label: `Needs Work (${needsWorkCount})` },
                { id: 'strong', label: `Strong (${strongCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-eyebrow transition-colors ${
                  filter === tab.id
                    ? 'border-accent bg-accent-tint text-accent'
                    : 'border-hairline bg-surface text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-4 max-h-[680px] space-y-2.5 overflow-y-auto pr-1">
            {visibleBullets.map((bullet) => {
              const isSelected = activeBullet?.id === bullet.id;
              return (
                <button
                  key={bullet.id}
                  type="button"
                  onClick={() => setSelectedId(bullet.id)}
                  className={`w-full border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-accent bg-surface'
                      : 'border-hairline bg-surface hover:border-ink-muted'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-medium uppercase tracking-eyebrow ${
                        bullet.status === 'strong'
                          ? 'bg-accent-tint px-2 py-0.5 text-accent'
                          : 'border border-hairline bg-canvas px-2 py-0.5 text-ink'
                      }`}
                    >
                      {bullet.status === 'strong' ? 'Strong' : 'Needs Work'}
                    </span>
                    <span className="mono-metric text-[10px] text-ink-muted">
                      Line {bullet.lineIndex + 1}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink">{bullet.original}</p>
                  {bullet.issues.length > 0 && (
                    <p className="mt-2 font-mono text-[10.5px] text-ink-muted">
                      {bullet.issues[0]}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Right: XYZ Editor */}
        <section className="lg:col-span-7">
          {activeBullet && activeDraft ? (
            <div className="border border-hairline bg-surface p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-4">
                <div>
                  <p className="eyebrow">Selected Bullet</p>
                  <h2 className="mt-1 font-display text-[22px] font-semibold tracking-heading text-ink">
                    Interactive XYZ Composer
                  </h2>
                </div>
                <div className="flex items-center gap-1 border border-hairline bg-canvas p-1">
                  {(['xyz', 'custom'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => updateDraft(activeBullet, { mode })}
                      className={`px-3 py-1 font-mono text-[10px] uppercase tracking-eyebrow ${
                        activeDraft.mode === mode
                          ? 'bg-accent text-surface'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {mode === 'xyz' ? 'XYZ Formula' : 'Freeform'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 border border-hairline bg-canvas p-4">
                <p className="eyebrow text-[10px]">Original Line</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink">
                  {activeBullet.original}
                </p>
                {activeBullet.issues.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {activeBullet.issues.map((issue) => (
                      <li
                        key={issue}
                        className="border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        {issue}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {activeDraft.mode === 'xyz' ? (
                <div className="mt-5 space-y-4">
                  <div>
                    <p className="eyebrow text-[10px]">Suggested Opening Verb</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {SUGGESTED_STRONG_VERBS.map((verb) => {
                        const selected = activeDraft.verb === verb;
                        return (
                          <button
                            key={verb}
                            type="button"
                            onClick={() => updateDraft(activeBullet, { verb })}
                            className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                              selected
                                ? 'border-accent bg-accent text-surface'
                                : 'border-hairline bg-canvas text-ink hover:border-accent hover:text-accent'
                            }`}
                          >
                            {verb}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="xyz-x" className="eyebrow block text-[10px]">
                      [X] Accomplished What?
                    </label>
                    <input
                      id="xyz-x"
                      type="text"
                      value={activeDraft.x}
                      onChange={(e) => updateDraft(activeBullet, { x: e.target.value })}
                      placeholder="e.g., an automated LLM evaluation pipeline across 12 model endpoints"
                      className="mt-1.5 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="xyz-y" className="eyebrow block text-[10px]">
                      [Y] Measured By (Metric: %, $, ₹, Latency, Users)
                    </label>
                    <input
                      id="xyz-y"
                      type="text"
                      value={activeDraft.y}
                      onChange={(e) => updateDraft(activeBullet, { y: e.target.value })}
                      placeholder="e.g., cutting manual QA time by 64% and lifting recall from 81% to 94%"
                      className="mt-1.5 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="xyz-z" className="eyebrow block text-[10px]">
                      [Z] By Doing How (Skills / Tools / Architecture)
                    </label>
                    <input
                      id="xyz-z"
                      type="text"
                      value={activeDraft.z}
                      onChange={(e) => updateDraft(activeBullet, { z: e.target.value })}
                      placeholder="e.g., instrumenting MLflow, pytest golden sets, and GitHub Actions CI/CD"
                      className="mt-1.5 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-5">
                  <label htmlFor="custom-bullet" className="eyebrow block text-[10px]">
                    Direct Edit
                  </label>
                  <textarea
                    id="custom-bullet"
                    rows={4}
                    value={activeDraft.custom}
                    onChange={(e) => updateDraft(activeBullet, { custom: e.target.value })}
                    className="mt-1.5 w-full border border-hairline bg-canvas p-3.5 text-[14px] leading-relaxed text-ink focus:border-accent focus:bg-surface focus:outline-none"
                  />
                </div>
              )}

              {/* Live Preview + Score Delta */}
              <div className="mt-6 border border-accent/30 bg-accent-tint/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="eyebrow text-[10px] text-accent">Live Rewrite Preview</p>
                  {projectedAnalysis && (
                    <div className="mono-metric text-[12px] font-semibold text-ink">
                      ATS Score: {analysis.compositeScore} →{' '}
                      <span className="text-accent">{projectedAnalysis.compositeScore}</span>{' '}
                      <span className="text-accent">
                        ({delta >= 0 ? `+${delta}` : delta})
                      </span>
                    </div>
                  )}
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-ink">
                  {composedText || 'Fill in [X], [Y], and [Z] above to preview your rewritten bullet.'}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={!composedText.trim()}
                  onClick={() => {
                    const updated = replaceBulletInResume(
                      resumeText,
                      activeBullet.lineIndex,
                      activeBullet.original,
                      composedText
                    );
                    onApplyBulletRewrite(updated);
                    setAppliedCount((c) => c + 1);
                    setDrafts((prev) => {
                      const next = { ...prev };
                      delete next[activeBullet.id];
                      return next;
                    });
                  }}
                  className="inline-flex items-center gap-2 border border-accent bg-accent px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-eyebrow text-surface transition-colors hover:border-ink hover:bg-ink disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Check className="h-3.5 w-3.5" />
                  Apply to Resume
                </button>
                <button
                  type="button"
                  disabled={!composedText.trim()}
                  onClick={() => void handleCopy(activeBullet.id, composedText)}
                  className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-4 py-2.5 font-mono text-[11px] uppercase tracking-eyebrow text-ink transition-colors hover:border-ink disabled:opacity-45"
                >
                  {copiedId === activeBullet.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Line
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDrafts((prev) => {
                      const next = { ...prev };
                      delete next[activeBullet.id];
                      return next;
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-2 font-mono text-[10px] uppercase tracking-eyebrow text-ink-muted hover:text-ink"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset Draft
                </button>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
