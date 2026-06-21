export default function Nav({ screen }) {
  const steps = [
    { id: 'environment', label: 'Environment' },
    { id: 'recording',   label: 'Record' },
    { id: 'playback',    label: 'Playback' },
    { id: 'annotate',    label: 'Annotate' },
    { id: 'duplicate',   label: 'Duplicate Check' },
    { id: 'form',        label: 'File Bug' },
    { id: 'success',     label: 'Done' },
  ]

  const activeIdx = steps.findIndex(s => s.id === screen)

  return (
    <nav className="sticky top-0 z-50 bg-panel border-b border-border">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5 flex-none">
          <div className="w-7 h-7 bg-accent rounded-lg flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="2.5" fill="white"/>
              <path d="M7 1v2M7 11v2M1 7h2M11 7h2" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="font-semibold text-sm text-body">QA Bug Tool</span>
        </div>

        {/* Step breadcrumb */}
        <div className="flex items-center gap-1 flex-1 overflow-hidden">
          {steps.slice(0, activeIdx + 1).map((step, i) => (
            <div key={step.id} className="flex items-center gap-1">
              {i > 0 && <span className="text-subtle text-xs mx-0.5">/</span>}
              <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                i === activeIdx
                  ? 'bg-accent/20 text-accent'
                  : 'text-muted'
              }`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-muted flex-none">
          <span className="w-1.5 h-1.5 rounded-full bg-success inline-block" />
          No backend · prototype
        </div>
      </div>
    </nav>
  )
}
