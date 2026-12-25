import { useEffect, useMemo, useState } from 'react';
import { ActiveTab, Header } from './components/Header';
import { AnalyzerView } from './components/AnalyzerView';
import { BulletRewriterView } from './components/BulletRewriterView';
import { ResumeBuilderView } from './components/ResumeBuilderView';
import { analyzeResume } from './lib/atsEngine';
import { RESUME_STORAGE_KEY, StructuredResume } from './lib/builderTypes';
import {
  ROLE_PRESETS,
  SAMPLE_RESUME_TEXT,
  SAMPLE_STRUCTURED_RESUME,
} from './data/presets';

function loadSavedBuilderResume(): StructuredResume {
  try {
    const raw = window.localStorage.getItem(RESUME_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StructuredResume;
      if (parsed && parsed.contact && Array.isArray(parsed.experience)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to clean sample if localStorage is unavailable or corrupted
  }
  return SAMPLE_STRUCTURED_RESUME;
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('analyze');
  const [resumeText, setResumeText] = useState<string>('');
  const [selectedPresetId, setSelectedPresetId] = useState<string>(ROLE_PRESETS[0].id);
  const [jdText, setJdText] = useState<string>(ROLE_PRESETS[0].description);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [builderResume, setBuilderResume] = useState<StructuredResume>(() =>
    loadSavedBuilderResume()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(builderResume));
    } catch {
      // Ignore storage quota errors
    }
  }, [builderResume]);

  const analysis = useMemo(
    () => analyzeResume(resumeText, jdText),
    [resumeText, jdText]
  );

  const handleLoadSample = () => {
    setResumeText(SAMPLE_RESUME_TEXT);
    setUploadedFileName('aarav-mehta-sample.pdf');
    if (!jdText.trim()) {
      setSelectedPresetId(ROLE_PRESETS[0].id);
      setJdText(ROLE_PRESETS[0].description);
    }
    setActiveTab('analyze');
  };

  const handleAnalyzeBuiltResume = (serializedText: string) => {
    setResumeText(serializedText);
    setUploadedFileName('built-resume-draft');
    setActiveTab('analyze');
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-body">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        atsScore={analysis.compositeScore}
        hasResume={resumeText.trim().length > 0}
        onLoadSample={handleLoadSample}
      />

      <main className="min-w-0">
        {activeTab === 'analyze' && (
          <AnalyzerView
            resumeText={resumeText}
            onResumeTextChange={setResumeText}
            jdText={jdText}
            onJdTextChange={setJdText}
            selectedPresetId={selectedPresetId}
            onSelectPreset={setSelectedPresetId}
            uploadedFileName={uploadedFileName}
            onUploadedFileNameChange={setUploadedFileName}
            analysis={analysis}
            onOpenRewriter={() => setActiveTab('rewrite')}
            onLoadSample={handleLoadSample}
          />
        )}

        {activeTab === 'rewrite' && (
          <BulletRewriterView
            resumeText={resumeText}
            jdText={jdText}
            analysis={analysis}
            onApplyBulletRewrite={(updated) => setResumeText(updated)}
            onLoadSample={handleLoadSample}
          />
        )}

        {activeTab === 'builder' && (
          <ResumeBuilderView
            resume={builderResume}
            onChange={setBuilderResume}
            onAnalyzeBuiltResume={handleAnalyzeBuiltResume}
          />
        )}
      </main>

      <footer className="no-print border-t border-hairline bg-canvas">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-2 px-4 py-6 sm:flex-row sm:items-center sm:px-8">
          <p className="font-mono text-[10.5px] uppercase tracking-eyebrow text-ink-muted">
            ResumeFit AI · Privacy-First Client-Side Career Intelligence
          </p>
          <p className="text-[12.5px] text-ink-muted">
            Built by Tanmay Atul Dhoot · Zero resume data leaves your browser.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
