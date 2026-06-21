import { useState } from 'react'

function fmt(secs) {
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

const FRAME_TIMES = ['0:24', '0:48', '1:12', '1:34', '2:01', '2:40', '3:10']
const DEFAULT_FRAME = 3

export default function PlaybackScreen({ env, duration, onCreateBug }) {
  const [selectedFrame, setSelectedFrame] = useState(DEFAULT_FRAME)
  const [scrubPct, setScrubPct] = useState(34)

  const totalSecs = duration || 272
  const currentTime = FRAME_TIMES[selectedFrame]

  const handleScrubClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
    setScrubPct(pct)
    const timeSecs = Math.floor((pct / 100) * totalSecs)
    const nearest = FRAME_TIMES.reduce((best, t, i) => {
      const [m, s] = t.split(':').map(Number)
      const diff = Math.abs(m * 60 + s - timeSecs)
      return diff < best.diff ? { i, diff } : best
    }, { i: 0, diff: Infinity })
    setSelectedFrame(nearest.i)
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-accent uppercase tracking-widest mb-1">Step 3 of 6</p>
        <h1 className="text-2xl font-bold text-body">Scrub to the bug frame</h1>
        <p className="text-sm text-muted mt-1">Use the timeline or click a thumbnail to pick the exact moment the issue appears.</p>
      </div>

      <div className="bg-panel border border-border rounded-xl overflow-hidden">
        {/* Status bar */}
        <div className="flex items-center gap-2 px-4 h-11 border-b border-border bg-surface/60">
          <svg className="w-3.5 h-3.5 text-muted" fill="none" viewBox="0 0 14 14">
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M5 4.5l4.5 2.5L5 9.5V4.5z" fill="currentColor"/>
          </svg>
          <span className="text-xs text-muted">Playback</span>
          <span className="text-xs text-border mx-1">·</span>
          <span className="text-xs text-body font-medium">{env?.name}</span>
          <span className="text-xs text-border mx-1">·</span>
          <span className="text-xs text-muted">frame @ {currentTime}</span>
        </div>

        <div className="p-5">
          {/* Video area */}
          <div className="relative bg-hatch border border-border rounded-lg flex items-center justify-center" style={{ height: 220 }}>
            <div className="w-14 h-14 bg-black/40 rounded-full flex items-center justify-center cursor-pointer hover:bg-black/60 transition-colors border border-white/10">
              <svg className="w-6 h-6 text-white ml-1" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 4l15 8-15 8V4z"/>
              </svg>
            </div>
            <span className="absolute top-3 left-3 text-xs text-dim bg-black/40 backdrop-blur-sm px-2 py-1 rounded-md font-mono">
              {currentTime}
            </span>
            <span className="absolute top-3 right-3 text-xs text-dim bg-black/40 backdrop-blur-sm px-2 py-1 rounded-md">
              {env?.browser}
            </span>
          </div>

          {/* Timeline */}
          <div className="flex items-center gap-3 mt-4">
            <span className="text-xs font-mono text-muted w-10">{currentTime}</span>
            <div
              className="flex-1 h-1.5 bg-card rounded-full relative cursor-pointer group"
              onClick={handleScrubClick}
            >
              <div className="h-full bg-accent rounded-full" style={{ width: `${scrubPct}%` }} />
              <div
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-accent rounded-full border-2 border-surface shadow-lg transition-transform group-hover:scale-110"
                style={{ left: `calc(${scrubPct}% - 8px)` }}
              />
            </div>
            <span className="text-xs font-mono text-muted w-10 text-right">{fmt(totalSecs)}</span>
          </div>

          {/* Frame thumbnails */}
          <div className="grid grid-cols-7 gap-2 mt-4">
            {FRAME_TIMES.map((t, i) => (
              <button
                key={t}
                onClick={() => {
                  setSelectedFrame(i)
                  const [m, s] = t.split(':').map(Number)
                  setScrubPct(((m * 60 + s) / totalSecs) * 100)
                }}
                className={`relative aspect-video bg-hatch-sm rounded border-2 transition-all ${
                  selectedFrame === i
                    ? 'border-accent shadow-[0_0_0_2px_rgba(99,102,241,0.3)]'
                    : 'border-border hover:border-subtle'
                }`}
              >
                {selectedFrame === i && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                      <path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                )}
                <span className="absolute bottom-0.5 left-0 right-0 text-center" style={{ fontSize: '7px', color: 'rgba(160,174,192,0.6)' }}>{t}</span>
              </button>
            ))}
          </div>

          <div className="flex justify-end mt-5">
            <button
              onClick={() => onCreateBug(currentTime)}
              className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
            >
              Create bug from this frame
              <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
