import { AppProviders } from '@/providers/AppProviders'
import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider'
import { AppRoutes } from '@/routes/AppRoutes'

function App() {
  return (
    <AppProviders>
      <SmoothScrollProvider>
        <AppRoutes />
      </SmoothScrollProvider>
    </AppProviders>
  )
}

export default App
