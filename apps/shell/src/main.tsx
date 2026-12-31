import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import './styles.css'

const HomePage = lazy(() => import('topbrains_home/HomePage'))

function App() {
  return (
    <Suspense fallback={<div className="loading" role="status">Loading TopBrains…</div>}>
      <HomePage />
    </Suspense>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
