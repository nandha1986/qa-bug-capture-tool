import { useRef, useState, useEffect, useCallback } from 'react'

const TOOLS = [
  { id: 'circle', icon: '○', title: 'Ellipse' },
  { id: 'rect',   icon: '▭', title: 'Rectangle' },
  { id: 'arrow',  icon: '↗', title: 'Arrow' },
  { id: 'text',   icon: 'T', title: 'Text' },
]
const COLORS = [
  { hex: '#f56565', label: 'Red' },
  { hex: '#f6e05e', label: 'Yellow' },
  { hex: '#68d391', label: 'Green' },
  { hex: '#90cdf4', label: 'Blue' },
]

export default function AnnotateScreen({ env, frameTime, onCreateBug, onDiscard }) {
  const canvasRef = useRef(null)
  const [tool, setTool] = useState('circle')
  const [color, setColor] = useState('#f56565')
  const [strokes, setStrokes] = useState([])
  const [drawing, setDrawing] = useState(null)

  const redraw = useCallback((strokeList, live = null) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Hatch background
    ctx.fillStyle = '#1a1d27'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = '#1e2130'
    ctx.lineWidth = 1
    for (let x = -canvas.height; x < canvas.width + canvas.height; x += 20) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x + canvas.height, canvas.height)
      ctx.stroke()
    }

    // Placeholder button
    ctx.fillStyle = '#1e2537'
    ctx.strokeStyle = '#2d3748'
    ctx.lineWidth = 1.5
    roundRect(ctx, canvas.width / 2 - 55, canvas.height / 2 - 18, 110, 36, 8)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#718096'
    ctx.font = '600 13px Inter, system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Submit', canvas.width / 2, canvas.height / 2 + 5)

    // Strokes
    ;[...strokeList, ...(live ? [live] : [])].forEach(s => drawStroke(ctx, s))
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const parent = canvas.parentElement
    canvas.width = parent.clientWidth
    canvas.height = parent.clientHeight
    redraw(strokes)
  }, [strokes, redraw])

  function getPos(e) {
    const rect = canvasRef.current.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  function onMouseDown(e) {
    if (tool === 'text') {
      const pos = getPos(e)
      const label = prompt('Annotation text:')
      if (label) {
        const updated = [...strokes, { tool, color, x: pos.x, y: pos.y, label }]
        setStrokes(updated)
        redraw(updated)
      }
      return
    }
    const pos = getPos(e)
    setDrawing({ tool, color, x1: pos.x, y1: pos.y, x2: pos.x, y2: pos.y })
  }

  function onMouseMove(e) {
    if (!drawing) return
    const pos = getPos(e)
    redraw(strokes, { ...drawing, x2: pos.x, y2: pos.y })
  }

  function onMouseUp(e) {
    if (!drawing) return
    const pos = getPos(e)
    const updated = [...strokes, { ...drawing, x2: pos.x, y2: pos.y }]
    setStrokes(updated)
    setDrawing(null)
    redraw(updated)
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-accent uppercase tracking-widest mb-1">Step 4 of 6</p>
        <h1 className="text-2xl font-bold text-body">Annotate the bug</h1>
        <p className="text-sm text-muted mt-1">Draw on the frame to highlight the issue, then create the bug report.</p>
      </div>

      <div className="bg-panel border border-border rounded-xl overflow-hidden">
        {/* Status bar */}
        <div className="flex items-center gap-2 px-4 h-11 border-b border-border bg-surface/60">
          <svg className="w-3.5 h-3.5 text-muted" fill="none" viewBox="0 0 14 14">
            <path d="M2 12L5 9m0 0l6-6a1.414 1.414 0 0 0-2-2L3 7m2 2l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span className="text-xs text-muted">Annotate</span>
          <span className="text-xs text-border mx-1">·</span>
          <span className="text-xs font-mono text-dim">{env?.name}</span>
          <span className="text-xs text-border mx-1">·</span>
          <span className="text-xs font-mono text-accent">{frameTime}</span>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border bg-surface/40">
          {/* Tool buttons */}
          <div className="flex items-center gap-1 p-1 bg-card rounded-lg border border-border">
            {TOOLS.map(t => (
              <button
                key={t.id}
                title={t.title}
                onClick={() => setTool(t.id)}
                className={`w-8 h-7 flex items-center justify-center text-sm rounded transition-colors font-mono ${
                  tool === t.id
                    ? 'bg-accent text-white'
                    : 'text-muted hover:text-body hover:bg-border'
                }`}
              >
                {t.icon}
              </button>
            ))}
          </div>

          <div className="w-px h-5 bg-border mx-1" />

          {/* Color swatches */}
          <div className="flex items-center gap-1.5">
            {COLORS.map(c => (
              <button
                key={c.hex}
                title={c.label}
                onClick={() => setColor(c.hex)}
                className={`w-5 h-5 rounded-full border-2 transition-transform ${
                  color === c.hex ? 'scale-125 border-white' : 'border-transparent scale-100'
                }`}
                style={{ background: c.hex }}
              />
            ))}
          </div>

          <div className="flex-1" />

          <button
            onClick={() => { const u = strokes.slice(0, -1); setStrokes(u); redraw(u) }}
            disabled={strokes.length === 0}
            className="flex items-center gap-1.5 text-xs text-muted hover:text-body disabled:opacity-30 disabled:cursor-not-allowed transition-colors px-2 py-1 rounded hover:bg-card"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 14 14">
              <path d="M2 5h8a3 3 0 0 1 0 6H7M2 5l3-3M2 5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Undo
          </button>
          <button
            onClick={() => { setStrokes([]); redraw([]) }}
            disabled={strokes.length === 0}
            className="text-xs text-muted hover:text-danger disabled:opacity-30 disabled:cursor-not-allowed transition-colors px-2 py-1 rounded hover:bg-card"
          >
            Clear
          </button>
        </div>

        {/* Canvas */}
        <div className="relative" style={{ height: 300, cursor: tool === 'text' ? 'text' : 'crosshair' }}>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
          />
          {/* Timestamp badge */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs bg-black/60 backdrop-blur-sm text-dim px-2.5 py-1.5 rounded-md border border-white/10 pointer-events-none font-mono">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12">
              <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M6 3.5V6l2 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            bug at {frameTime}
          </div>
          {strokes.length === 0 && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-8 text-xs text-subtle/50 pointer-events-none select-none">
              Draw to annotate the issue
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-surface/40">
          <button
            onClick={onDiscard}
            className="text-sm text-muted hover:text-danger transition-colors"
          >
            Discard
          </button>
          <button
            onClick={() => onCreateBug(canvasRef.current?.toDataURL('image/png') || null)}
            className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            Create bug report
            <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

function drawStroke(ctx, s) {
  ctx.strokeStyle = s.color
  ctx.fillStyle = s.color
  ctx.lineWidth = 2.5
  ctx.lineCap = 'round'

  if (s.tool === 'circle') {
    const rx = Math.abs(s.x2 - s.x1) / 2
    const ry = Math.abs(s.y2 - s.y1) / 2
    ctx.beginPath()
    ctx.ellipse((s.x1 + s.x2) / 2, (s.y1 + s.y2) / 2, Math.max(rx, 4), Math.max(ry, 4), 0, 0, Math.PI * 2)
    ctx.stroke()
  } else if (s.tool === 'rect') {
    ctx.beginPath()
    ctx.strokeRect(s.x1, s.y1, s.x2 - s.x1, s.y2 - s.y1)
  } else if (s.tool === 'arrow') {
    const dx = s.x2 - s.x1, dy = s.y2 - s.y1
    const len = Math.sqrt(dx * dx + dy * dy)
    if (len < 5) return
    const angle = Math.atan2(dy, dx)
    ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke()
    const hw = 10
    ctx.beginPath()
    ctx.moveTo(s.x2, s.y2)
    ctx.lineTo(s.x2 - hw * Math.cos(angle - 0.4), s.y2 - hw * Math.sin(angle - 0.4))
    ctx.lineTo(s.x2 - hw * Math.cos(angle + 0.4), s.y2 - hw * Math.sin(angle + 0.4))
    ctx.closePath(); ctx.fill()
  } else if (s.tool === 'text') {
    ctx.font = 'bold 13px Inter, system-ui, sans-serif'
    ctx.textAlign = 'left'
    ctx.fillText(s.label, s.x, s.y)
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}
