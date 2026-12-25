import { FileSearch, PenTool, FileText, Sparkles } from 'lucide-react';

export type ActiveTab = 'analyze' | 'rewrite' | 'builder';

interface HeaderProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  atsScore: number;
  hasResume: boolean;
  onLoadSample: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string; icon: typeof FileSearch }[] = [
  { id: 'analyze', label: 'Analyze', icon: FileSearch },
  { id: 'rewrite', label: 'Rewrite', icon: PenTool },
  { id: 'builder', label: 'Builder', icon: FileText },
];

export function Header({
  activeTab,
  onTabChange,
  atsScore,
  hasResume,
  onLoadSample,
}: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4">
        <button
          type="button"
          onClick={() => onTabChange('analyze')}
          className="flex items-center gap-3 text-left focus-visible:outline-accent"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink bg-ink font-mono text-[11px] font-semibold tracking-wider text-surface">
            RF
          </span>
          <div className="min-w-0">
            <div className="font-display text-[17px] font-bold leading-none tracking-heading text-ink">
              ResumeFit AI
            </div>
            <div className="mt-1 hidden font-mono text-[10px] uppercase tracking-eyebrow text-ink-muted sm:block">
              ATS Career Intelligence
            </div>
          </div>
        </button>

        <nav
          aria-label="Primary"
          className="order-3 flex w-full items-center gap-1 border-t border-hairline pt-2 sm:order-2 sm:w-auto sm:gap-2 sm:border-t-0 sm:pt-0"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onTabChange(id)}
                className={`relative flex flex-1 items-center justify-center gap-2 px-3 py-2 font-mono text-[11px] uppercase tracking-eyebrow transition-colors sm:flex-initial sm:px-4 ${
                  active
                    ? 'text-accent'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                <span>{label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-2 right-2 h-[2px] bg-accent sm:left-3 sm:right-3"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="order-2 flex items-center gap-3 sm:order-3">
          {hasResume && (
            <div className="hidden items-center gap-2 border border-hairline bg-surface px-3 py-1.5 md:flex">
              <span className="eyebrow text-[10px]">Score</span>
              <span className="mono-metric text-[13px] font-semibold text-accent">
                {atsScore}
              </span>
              <span className="mono-metric text-[11px] text-ink-muted">/100</span>
            </div>
          )}
          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex items-center gap-1.5 border border-accent bg-accent px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-eyebrow text-surface transition-colors hover:bg-ink hover:border-ink"
          >
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="hidden sm:inline">Load Sample</span>
            <span className="inline sm:hidden">Sample</span>
          </button>
        </div>
      </div>
    </header>
  );
}
