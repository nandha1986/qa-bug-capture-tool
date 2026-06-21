import { useState } from 'react'

function fmt(secs) {
  if (!secs) return '0:00'
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function BugForm({ env, frameTime, duration, canvasSnapshot, relatedBug, onFile, onCancel }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('High')
  const [description, setDescription] = useState('')
  const [filing, setFiling] = useState(false)

  const handleFile = () => {
    if (!title.trim()) return
    setFiling(true)
    setTimeout(() => onFile({ title: title.trim(), priority, description }), 600)
  }

  const PRIORITY_COLORS = { Critical: 'text-red-400', High: 'text-orange-400', Medium: 'text-yellow-400', Low: 'text-blue-400' }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-accent uppercase tracking-widest mb-1">Step 6 of 6</p>
        <h1 className="text-2xl font-bold text-body">File the bug</h1>
        <p className="text-sm text-muted mt-1">Environment metadata is locked in. Just add a title and priority.</p>
      </div>

      {relatedBug && (
        <div className="flex items-center gap-2 bg-accent/5 border border-accent/20 rounded-lg px-4 py-2.5">
          <svg className="w-4 h-4 text-accent flex-none" fill="none" viewBox="0 0 16 16">
            <path d="M10 6l-4 4M6 6l4 4M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span className="text-xs text-accent">Linked · related to <strong>{relatedBug.bugId}</strong> — "{relatedBug.title}"</span>
        </div>
      )}

      <div className="flex gap-4 items-start">
        {/* Left: form */}
        <div className="flex-1 bg-panel border border-border rounded-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 h-10 border-b border-border bg-surface/60">
            <svg className="w-3.5 h-3.5 text-muted" fill="none" viewBox="0 0 14 14">
              <path d="M7 2L2 12h10L7 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M7 6v3M7 10.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="text-xs text-muted">Bug report</span>
          </div>

          <div className="p-5 space-y-5">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-dim mb-1.5">
                Title <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Submit button unresponsive on iPad Safari"
                className="w-full bg-card border border-border rounded-lg px-3.5 py-2.5 text-sm text-body placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
              />
            </div>

            {/* Auto-filled metadata */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <svg className="w-3.5 h-3.5 text-muted" fill="none" viewBox="0 0 14 14">
                  <rect x="2" y="4" width="10" height="7" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M4 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" stroke="currentColor" strokeWidth="1.2"/>
                </svg>
                <span className="text-xs font-semibold text-muted uppercase tracking-wide">Auto-filled · Read-only</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Browser', value: env?.browser },
                  { label: 'Device',  value: env?.device  },
                  { label: 'OS',      value: env?.os      },
                  { label: 'Timestamp', value: frameTime  },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-autofill border border-border rounded-lg px-3 py-2.5 cursor-not-allowed">
                    <p className="text-xs text-subtle mb-0.5">{label}</p>
                    <p className="text-sm text-muted font-medium">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-xs font-semibold text-dim mb-1.5">Priority</label>
              <div className="flex gap-2">
                {['Critical', 'High', 'Medium', 'Low'].map(p => (
                  <button
                    key={p}
                    onClick={() => setPriority(p)}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                      priority === p
                        ? 'bg-card border-accent text-accent'
                        : 'bg-autofill border-border text-muted hover:border-subtle hover:text-dim'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-dim mb-1.5">Description <span className="text-subtle font-normal">(optional)</span></label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Add any extra context or steps to reproduce…"
                rows={3}
                className="w-full bg-card border border-border rounded-lg px-3.5 py-2.5 text-sm text-body placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors resize-none"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-5 py-3 border-t border-border bg-surface/40">
            <button onClick={onCancel} className="text-sm text-muted hover:text-body transition-colors">
              Cancel
            </button>
            <button
              onClick={handleFile}
              disabled={!title.trim() || filing}
              className="flex items-center gap-2 bg-accent hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
            >
              {filing ? (
                <><svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25"/><path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>Filing…</>
              ) : (
                <><svg className="w-4 h-4" fill="none" viewBox="0 0 16 16"><path d="M2 10l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>File to Jira</>
              )}
            </button>
          </div>
        </div>

        {/* Right: attachments */}
        <div className="w-48 flex-none space-y-3">
          <div className="bg-panel border border-border rounded-xl overflow-hidden">
            <div className="px-4 py-2.5 border-b border-border">
              <p className="text-xs font-semibold text-muted uppercase tracking-wider">Attached</p>
            </div>
            <div className="p-3 space-y-3">
              {/* Screenshot */}
              <div>
                {canvasSnapshot
                  ? <img src={canvasSnapshot} alt="Annotated frame" className="w-full rounded-md border border-border object-cover" style={{ aspectRatio: '16/11' }} />
                  : <div className="w-full bg-hatch-sm rounded-md border border-border" style={{ aspectRatio: '16/11' }} />
                }
                <p className="text-xs text-muted mt-1.5">Annotated screenshot</p>
              </div>

              {/* Video */}
              <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-2.5 py-2">
                <svg className="w-4 h-4 text-muted flex-none" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M4 3l9 5-9 5V3z"/>
                </svg>
                <span className="text-xs text-dim font-mono">{fmt(duration)}</span>
              </div>
            </div>
          </div>

          {/* Priority preview */}
          <div className="bg-panel border border-border rounded-xl px-4 py-3">
            <p className="text-xs text-muted mb-1">Priority set to</p>
            <p className={`text-sm font-bold ${PRIORITY_COLORS[priority]}`}>{priority}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
