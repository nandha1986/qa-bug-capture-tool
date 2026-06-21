import { useState, useEffect, useRef } from 'react'

function fmt(secs) {
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function RecordingScreen({ env, onStop }) {
  const [time, setTime] = useState(0)
  const [paused, setPaused] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(() => setTime(t => t + 1), 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [paused])

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-accent uppercase tracking-widest mb-1">Step 2 of 6</p>
        <h1 className="text-2xl font-bold text-body">Recording in progress</h1>
        <p className="text-sm text-muted mt-1">Test the feature. Hit <span className="text-body font-medium">Mark Bug</span> at the exact moment something breaks, then Stop.</p>
      </div>

      <div className="bg-panel border border-border rounded-xl overflow-hidden">
        {/* Status bar */}
        <div className="flex items-center justify-between px-4 h-11 border-b border-border bg-surface/60">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full bg-red-500 ${paused ? '' : 'animate-rec'}`} />
            <span className="text-xs font-medium text-body">{paused ? 'PAUSED' : 'RECORDING'}</span>
            <span className="text-xs text-muted ml-2">{env?.browser} · {env?.device} · {env?.os}</span>
          </div>
          <span className="font-mono text-sm font-semibold text-body">{fmt(time)}</span>
        </div>

        {/* Viewport */}
        <div className="relative bg-hatch" style={{ minHeight: 360 }}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-card/60 rounded-xl flex items-center justify-center mx-auto mb-3 border border-border">
                <svg className="w-8 h-8 text-subtle" fill="none" viewBox="0 0 24 24">
                  <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <p className="text-xs text-subtle uppercase tracking-wider">Live browser viewport</p>
              <p className="text-xs text-subtle/60 mt-0.5">Test session in progress</p>
            </div>
          </div>

          {/* Mark bug button — floating bottom right */}
          <div className="absolute bottom-4 right-4">
            <button className="flex items-center gap-2 bg-red-500/90 hover:bg-red-500 text-white px-4 py-2.5 rounded-full text-sm font-medium shadow-lg transition-colors backdrop-blur-sm">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 14 14">
                <circle cx="7" cy="7" r="2.5" fill="currentColor"/>
                <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              Mark Bug
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 px-4 py-3 border-t border-border bg-surface/40">
          <button
            onClick={() => onStop(time)}
            className="flex items-center gap-2 bg-body text-surface hover:bg-dim px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="currentColor">
              <rect x="2" y="2" width="10" height="10" rx="1.5"/>
            </svg>
            Stop
          </button>
          <button
            onClick={() => setPaused(p => !p)}
            className="flex items-center gap-2 bg-card hover:bg-border text-dim hover:text-body px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-border"
          >
            {paused
              ? <><svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="currentColor"><path d="M3 2l9 5-9 5V2z"/></svg>Resume</>
              : <><svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="currentColor"><rect x="2" y="2" width="3.5" height="10" rx="1"/><rect x="8.5" y="2" width="3.5" height="10" rx="1"/></svg>Pause</>
            }
          </button>
          <button className="flex items-center gap-2 bg-card hover:bg-border text-dim hover:text-body px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-border">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 14 14">
              <rect x="1" y="1" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M1 5h12" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2"/>
            </svg>
            Screenshot
          </button>
        </div>
      </div>
    </div>
  )
}
