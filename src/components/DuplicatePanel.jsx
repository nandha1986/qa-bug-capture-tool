export default function DuplicatePanel({ match, canvasSnapshot, frameTime, env, onLink, onDismissFileNew, onCreateNew, onLinkInstead }) {
  const isExact = match?.type === 'exact'

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-accent uppercase tracking-widest mb-1">Step 5 of 6 · Duplicate Check</p>
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-none ${isExact ? 'bg-success/20' : 'bg-warning/20'}`}>
            {isExact
              ? <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 16 16"><path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              : <svg className="w-4 h-4 text-warning" fill="none" viewBox="0 0 16 16"><path d="M8 6v4M8 12h.01M8 2L1 14h14L8 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            }
          </div>
          <div>
            <h1 className="text-2xl font-bold text-body">
              {isExact ? 'Exact match found' : 'Similar bug found'}
            </h1>
            <p className="text-sm text-muted">
              {isExact
                ? `${match.confidence}% visual similarity — this looks like a duplicate of ${match.bugId}.`
                : `${match.confidence}% confidence match — could be related, your call.`}
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        {/* Left: your frame */}
        <div className="flex-1 bg-panel border border-border rounded-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 h-10 border-b border-border bg-surface/60">
            <span className="text-xs text-muted">Your annotation</span>
            <span className="text-xs text-border mx-1">·</span>
            <span className="text-xs font-mono text-dim">{env?.browser} · {frameTime}</span>
          </div>
          <div className="relative bg-hatch flex items-center justify-center opacity-80" style={{ height: 260 }}>
            {canvasSnapshot
              ? <img src={canvasSnapshot} alt="Your annotation" className="w-full h-full object-contain" />
              : <div className="w-32 h-14 border-2 border-subtle/40 rounded-full" />
            }
          </div>
        </div>

        {/* Right: match panel */}
        <div className={`w-72 flex-none bg-panel border rounded-xl overflow-hidden flex flex-col ${isExact ? 'border-success/40' : 'border-warning/40'}`}>
          <div className={`px-4 py-3 border-b ${isExact ? 'border-success/20 bg-success/5' : 'border-warning/20 bg-warning/5'}`}>
            <p className={`text-xs font-semibold uppercase tracking-wider ${isExact ? 'text-success' : 'text-warning'}`}>
              {isExact ? '✓ Exact Match' : '⚠ Similar Bug'}
            </p>
            <p className="text-xs text-muted mt-0.5">{isExact ? "We've seen this before." : "Could be related — your call."}</p>
          </div>

          <div className="p-4 flex-1">
            {/* Side-by-side mini thumbnails */}
            <div className="flex gap-2 mb-4">
              <div className="flex-1">
                <div className="aspect-video bg-hatch-sm rounded-md border border-border" />
                <p className="text-xs text-muted text-center mt-1">Yours</p>
              </div>
              <div className="flex-1">
                <div className="aspect-video bg-hatch-sm rounded-md border border-border" />
                <p className="text-xs text-muted text-center mt-1">{match?.bugId}</p>
              </div>
            </div>

            {/* Bug card */}
            <div className="bg-card border border-border rounded-lg p-3 mb-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-dim">{match?.bugId}</p>
                  <p className="text-sm text-body mt-0.5">"{match?.title}"</p>
                  {match?.filer && (
                    <p className="text-xs text-muted mt-1">{match.filer} · {match.daysAgo}d ago</p>
                  )}
                </div>
              </div>
              {/* Confidence bar */}
              <div className="mt-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-muted">Visual similarity</span>
                  <span className={`text-xs font-bold ${isExact ? 'text-success' : 'text-warning'}`}>{match?.confidence}%</span>
                </div>
                <div className="h-1.5 bg-border rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${isExact ? 'bg-success' : 'bg-warning'}`}
                    style={{ width: `${match?.confidence}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="p-4 border-t border-border space-y-2">
            {isExact ? (
              <>
                <button
                  onClick={onLink}
                  className="w-full bg-success/90 hover:bg-success text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
                >
                  Link to {match?.bugId}
                </button>
                <button
                  onClick={onDismissFileNew}
                  className="w-full bg-card hover:bg-border text-dim hover:text-body py-2.5 rounded-lg text-sm font-medium transition-colors border border-border"
                >
                  Dismiss · File as new
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onCreateNew}
                  className="w-full bg-accent hover:bg-accent-hover text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
                >
                  Create new bug
                </button>
                <button
                  onClick={onLinkInstead}
                  className="w-full bg-card hover:bg-border text-dim hover:text-body py-2.5 rounded-lg text-sm font-medium transition-colors border border-border"
                >
                  Link instead
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Info note */}
      <div className="flex items-start gap-3 bg-accent/5 border border-accent/20 rounded-xl px-4 py-3">
        <svg className="w-4 h-4 text-accent mt-0.5 flex-none" fill="none" viewBox="0 0 16 16">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M8 5v3.5M8 11h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <p className="text-xs text-accent/80 leading-relaxed">
          Detection runs <strong className="text-accent">before</strong> the form — so linking (the cheaper outcome) is always the default.
          Confidence sets which button is primary, but you always keep both options.
        </p>
      </div>
    </div>
  )
}
