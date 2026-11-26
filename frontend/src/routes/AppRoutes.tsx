import { useCallback } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { BrandPanel, Wordmark } from '../components/BrandPanel'
import { LoginPage } from '../components/LoginPage'
import { RegistrationForm } from '../components/RegistrationForm'
import { Toast } from '../components/Toast'

type NavigationMessage = { toastMessage?: string } | null

function AppLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const routeMessage = (location.state as NavigationMessage)?.toastMessage
  const closeToast = useCallback(() => {
    navigate(location.pathname, { replace: true, state: null })
  }, [location.pathname, navigate])

  return (
    <main className="page-shell">
      <BrandPanel />
      <section className="form-panel">
        <Wordmark mobile />
        <Outlet />
        <div className="form-footer"><span>© 2026 Synapse, Inc.</span><span>BUILT FOR BETTER CONVERSATIONS</span></div>
      </section>
      {routeMessage && (
        <Toast message={routeMessage} onClose={closeToast} />
      )}
    </main>
  )
}

function RegisterRoute() {
  const navigate = useNavigate()

  return (
    <RegistrationForm
      onRegistered={(name) => navigate('/login', {
        state: { toastMessage: `Account created successfully. Welcome, ${name}!` },
      })}
      onShowLogin={() => navigate('/login')}
    />
  )
}

function LoginRoute() {
  const navigate = useNavigate()
  return <LoginPage onCreateAccount={() => navigate('/register')} />
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/register" replace />} />
          <Route path="/register" element={<RegisterRoute />} />
          <Route path="/login" element={<LoginRoute />} />
          <Route path="*" element={<Navigate to="/register" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
