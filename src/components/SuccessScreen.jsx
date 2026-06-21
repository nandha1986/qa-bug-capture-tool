export default function SuccessScreen({ filedBug, onKeepTesting }) {
  const PRIORITY_COLORS = { Critical: 'bg-red-500/20 text-red-400', High: 'bg-orange-500/20 text-orange-400', Medium: 'bg-yellow-500/20 text-yellow-400', Low: 'bg-blue-500/20 text-blue-400' }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 py-12">
      {/* Check animation */}
      <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center border-2 border-success/40">
        <svg className="w-10 h-10 text-success" fill="none" viewBox="0 0 40 40">
          <path d="M8 21l8 8 16-16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <div className="text-center">
        <h1 className="text-3xl font-bold text-body mb-2">Bug filed successfully</h1>
        <p className="text-muted text-sm">Under 5 minutes, start to finish — no tool switching.</p>
      </div>

      {/* Ticket card */}
      <div className="bg-panel border border-border rounded-xl w-96 max-w-full overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-accent">{filedBug?.id}</span>
            <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded-full font-medium">Open</span>
          </div>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PRIORITY_COLORS[filedBug?.priority] || 'bg-card text-muted'}`}>
            {filedBug?.priority}
          </span>
        </div>
        <div className="px-5 py-4">
          <p className="text-sm font-medium text-body mb-3">"{filedBug?.title}"</p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="flex items-center gap-1 text-xs text-muted bg-card px-2 py-1 rounded-md">
              🌐 {filedBug?.browser}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted bg-card px-2 py-1 rounded-md">
              📎 2 files attached
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
            <path d="M9 2h5v5M14 2L8 8M6 3H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          View in Jira
        </button>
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
    </div>
  )
}
