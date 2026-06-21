import { useState } from 'react'
import Nav from './components/Nav'
import EnvironmentSelect from './components/EnvironmentSelect'
import RecordingScreen from './components/RecordingScreen'
import PlaybackScreen from './components/PlaybackScreen'
import AnnotateScreen from './components/AnnotateScreen'
import DuplicatePanel from './components/DuplicatePanel'
import BugForm from './components/BugForm'
import SuccessScreen from './components/SuccessScreen'
import LinkedSuccess from './components/LinkedSuccess'

const ENVIRONMENTS = [
  { id: 'safari1',  name: 'Safari v1.s87e8', browser: 'Safari v1',   device: 'iPad Pro',     os: 'iOS 17',      network: 'WiFi' },
  { id: 'chrome1',  name: 'Chrome v1',        browser: 'Chrome v1',   device: 'MacBook Pro',  os: 'macOS 14',    network: 'WiFi' },
  { id: 'mozilla1', name: 'Firefox v1',        browser: 'Firefox v1',  device: 'Windows PC',   os: 'Windows 11',  network: 'LTE'  },
]

function getDuplicateMatch(envId) {
  if (envId === 'chrome1')  return { type: 'exact',   confidence: 94, bugId: 'BUG-123', title: 'Button broken', filer: 'Sarah', daysAgo: 2 }
  if (envId === 'mozilla1') return { type: 'similar', confidence: 78, bugId: 'BUG-456', title: 'Form issue' }
  return null
}

const INIT = {
  screen: 'environment',
  env: null,
  recordingTime: 0,
  selectedFrameTime: '1:34',
  canvasSnapshot: null,
  duplicateMatch: null,
  linkedBug: null,
  relatedBug: null,
  filedBug: null,
  testedEnvs: [],
}

export default function App() {
  const [state, setState] = useState(INIT)
  const go = (patch) => setState(s => ({ ...s, ...patch }))

  const handleFileNow = (formData) => {
    const bugId = 'BUG-' + (780 + Math.floor(Math.random() * 20))
    go({
      filedBug: { id: bugId, ...formData, browser: state.env?.browser },
      testedEnvs: [...state.testedEnvs, state.env?.id],
      screen: 'success',
    })
  }

  const handleKeepTesting = () => go({
    ...INIT,
    testedEnvs: state.testedEnvs,
  })

  return (
    <div className="min-h-screen bg-surface">
      <Nav screen={state.screen} />
      <div className="max-w-5xl mx-auto px-6 py-8">
        {state.screen === 'environment' && (
          <EnvironmentSelect
            environments={ENVIRONMENTS}
            selectedEnv={state.env}
            testedEnvs={state.testedEnvs}
            onSelectEnv={(env) => go({ env })}
            onRecord={() => go({ screen: 'recording', recordingTime: 0 })}
          />
        )}
        {state.screen === 'recording' && (
          <RecordingScreen
            env={state.env}
            onStop={(time) => go({ screen: 'playback', recordingTime: time })}
          />
        )}
        {state.screen === 'playback' && (
          <PlaybackScreen
            env={state.env}
            duration={state.recordingTime}
            onCreateBug={(frameTime) => go({ screen: 'annotate', selectedFrameTime: frameTime })}
          />
        )}
        {state.screen === 'annotate' && (
          <AnnotateScreen
            env={state.env}
            frameTime={state.selectedFrameTime}
            onCreateBug={(snapshot) => {
              const match = getDuplicateMatch(state.env?.id)
              go({ canvasSnapshot: snapshot, duplicateMatch: match, screen: match ? 'duplicate' : 'form' })
            }}
            onDiscard={() => go({ screen: 'playback' })}
          />
        )}
        {state.screen === 'duplicate' && (
          <DuplicatePanel
            match={state.duplicateMatch}
            canvasSnapshot={state.canvasSnapshot}
            frameTime={state.selectedFrameTime}
            env={state.env}
            onLink={() => go({ linkedBug: state.duplicateMatch, screen: 'linked' })}
            onDismissFileNew={() => go({ relatedBug: state.duplicateMatch, screen: 'form' })}
            onCreateNew={() => go({ screen: 'form' })}
            onLinkInstead={() => go({ linkedBug: state.duplicateMatch, screen: 'linked' })}
          />
        )}
        {state.screen === 'linked' && (
          <LinkedSuccess
            linkedBug={state.linkedBug}
            env={state.env}
            onKeepTesting={handleKeepTesting}
          />
        )}
        {state.screen === 'form' && (
          <BugForm
            env={state.env}
            frameTime={state.selectedFrameTime}
            duration={state.recordingTime}
            canvasSnapshot={state.canvasSnapshot}
            relatedBug={state.relatedBug}
            onFile={handleFileNow}
            onCancel={() => go({ screen: 'environment' })}
          />
        )}
        {state.screen === 'success' && (
          <SuccessScreen
            filedBug={state.filedBug}
            onKeepTesting={handleKeepTesting}
          />
        )}
      </div>
    </div>
  )
}
