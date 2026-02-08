import { AppShell } from './components/layout/AppShell'
import { ColorSystemGenerator } from './generators/color/ColorSystemGenerator'

function App() {
  return (
    <div className="app">
      <AppShell>
        <ColorSystemGenerator />
      </AppShell>
    </div>
  )
}

export default App
