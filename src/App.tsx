import { DemoProvider, useDemo } from './state/engine'
import { Header } from './components/Header'
import { KeepingTabs } from './components/KeepingTabs'
import { TeammatesPanel } from './components/TeammatesPanel'
import { EventFeed } from './components/EventFeed'
import { ActionQueue } from './components/ActionQueue'
import { EvidencePanel } from './components/EvidencePanel'
import { WelcomeBack } from './components/WelcomeBack'
import { IntroScreen } from './components/IntroScreen'

function Shell() {
  const { state } = useDemo()

  if (state.phase === 'intro') {
    return <IntroScreen />
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-5 px-5 py-5 lg:grid-cols-[300px_minmax(0,1fr)_300px]">
        <div className="order-2 lg:order-1">
          <TeammatesPanel />
          <KeepingTabs />
        </div>
        <div className="order-1 lg:order-2">
          <ActionQueue />
        </div>
        <div className="order-3">
          <EventFeed />
        </div>
      </main>
      <EvidencePanel />
      <WelcomeBack />
    </div>
  )
}

export default function App() {
  return (
    <DemoProvider>
      <Shell />
    </DemoProvider>
  )
}
