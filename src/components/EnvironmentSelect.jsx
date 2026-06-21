const SESSION_MAX = 5

export default function EnvironmentSelect({ environments, selectedEnv, testedEnvs, onSelectEnv, onRecord }) {
  const sessionCount = testedEnvs.length + (selectedEnv ? 1 : 0)

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-accent uppercase tracking-widest mb-1">Step 1 of 6</p>
        <h1 className="text-2xl font-bold text-body">Select test environment</h1>
        <p className="text-sm text-muted mt-1">Browser, device, OS and network bind to the session — no manual entry.</p>
      </div>

      <div className="flex gap-4">
        {/* Sidebar */}
        <div className="w-56 flex-none bg-panel border border-border rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <p className="text-xs font-semibold text-muted uppercase tracking-wider">Environments</p>
          </div>
          <div className="p-2 space-y-0.5">
            {environments.map((env) => {
              const isTested = testedEnvs.includes(env.id)
              const isSelected = selectedEnv?.id === env.id
              return (
                <button
                  key={env.id}
                  onClick={() => onSelectEnv(env)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-colors ${
                    isSelected
                      ? 'bg-accent/15 text-accent font-medium'
                      : 'text-dim hover:bg-card hover:text-body'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-none transition-colors ${
                    isSelected ? 'border-accent bg-accent' : isTested ? 'border-success bg-success/20' : 'border-border'
                  }`}>
                    {(isSelected || isTested) && (
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3l2 2 4-4" stroke={isSelected ? 'white' : '#48bb78'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </span>
                  <span className="truncate">{env.name}</span>
                </button>
              )
            })}
          </div>

          {/* Session counter */}
          <div className="px-4 pb-4 pt-2 border-t border-border mt-1">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-muted">Sessions used</p>
              <p className="text-xs font-medium text-body">{sessionCount}/{SESSION_MAX}</p>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: SESSION_MAX }).map((_, i) => (
                <div key={i} className={`flex-1 h-1.5 rounded-full transition-colors ${i < sessionCount ? 'bg-accent' : 'bg-border'}`} />
              ))}
            </div>
            {sessionCount >= SESSION_MAX - 1 && (
              <p className="text-xs text-warning mt-2">
                {SESSION_MAX - sessionCount === 0 ? 'Storage full.' : `${SESSION_MAX - sessionCount} slot remaining`}
              </p>
            )}
          </div>
        </div>

        {/* Detail panel */}
        <div className="flex-1 bg-panel border border-border rounded-xl overflow-hidden">
          {selectedEnv ? (
            <div className="h-full flex flex-col">
              <div className="flex items-start justify-between p-5 border-b border-border">
                <div>
                  <p className="text-xs text-muted mb-0.5">Selected environment</p>
                  <h2 className="text-lg font-semibold text-body">{selectedEnv.name}</h2>
                </div>
                <button
                  onClick={onRecord}
                  className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  Start Recording
                </button>
              </div>

              <div className="p-5 flex-1">
                <div className="flex items-center gap-1.5 mb-3">
                  <svg className="w-3.5 h-3.5 text-muted" fill="none" viewBox="0 0 16 16">
                    <rect x="2" y="4" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M5 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                  <span className="text-xs font-medium text-muted uppercase tracking-wide">Metadata locked to session</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Browser',  value: selectedEnv.browser, icon: '🌐' },
                    { label: 'Device',   value: selectedEnv.device,  icon: '💻' },
                    { label: 'OS',       value: selectedEnv.os,      icon: '⚙️' },
                    { label: 'Network',  value: selectedEnv.network, icon: '📶' },
                  ].map(({ label, value, icon }) => (
                    <div key={label} className="bg-autofill border border-border rounded-lg px-3.5 py-3">
                      <p className="text-xs text-muted mb-0.5">{icon} {label}</p>
                      <p className="text-sm font-medium text-dim">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-start gap-2 bg-accent/5 border border-accent/20 rounded-lg px-3.5 py-3">
                  <svg className="w-4 h-4 text-accent mt-0.5 flex-none" fill="none" viewBox="0 0 16 16">
                    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M8 5v3.5M8 11h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <p className="text-xs text-accent/80 leading-relaxed">
                    These fields auto-populate every bug filed in this session. You'll never type them manually.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[240px] flex flex-col items-center justify-center gap-3 text-center px-8">
              <div className="w-12 h-12 bg-card rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-muted" fill="none" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-dim">Pick an environment</p>
                <p className="text-xs text-muted mt-1">Select a browser from the sidebar to lock its metadata and start recording.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
