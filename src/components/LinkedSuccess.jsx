export default function LinkedSuccess({ linkedBug, env, onKeepTesting }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 py-12">
      <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center border-2 border-success/40">
        <svg className="w-10 h-10 text-success" fill="none" viewBox="0 0 40 40">
          <path d="M15 20h10M20 15v10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="text-center">
        <h1 className="text-3xl font-bold text-body mb-2">Recording linked</h1>
        <p className="text-muted text-sm">No duplicate created. Your evidence is now attached to the existing bug.</p>
      </div>

      <div className="bg-panel border border-success/30 rounded-xl w-96 max-w-full overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border bg-success/5">
          <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 16 16">
            <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-xs font-medium text-success">Video linked to {linkedBug?.bugId}</span>
        </div>
        <div className="px-5 py-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-sm font-bold text-accent">{linkedBug?.bugId}</span>
            <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full font-medium">2 recordings</span>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2">
              <span className="w-2 h-2 rounded-full bg-success flex-none" />
              <span className="text-xs text-dim">Safari ✓</span>
            </div>
            <div className="flex-1 flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2">
              <span className="w-2 h-2 rounded-full bg-success flex-none" />
              <span className="text-xs text-dim">{env?.browser} ✓</span>
            </div>
          </div>
          <p className="text-xs text-muted mt-3 leading-relaxed">
            Developers now see this reproduces on multiple browsers — stronger signal, zero duplicate noise.
          </p>
        </div>
      </div>

      <button
        onClick={onKeepTesting}
        className="flex items-center gap-2 bg-card hover:bg-border text-dim hover:text-body px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors border border-border"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Keep Testing
      </button>
    </div>
  )
}
