import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { ThemeProvider } from '@/components/ui/theme-provider'
import { PublicLayout } from '@/layout/public-layout'
import { AdminLayout } from '@/layout/admin-layout'
import { HomePage } from '@/features/properties/pages/home-page'
import { PropertyDetailPage } from '@/features/properties/pages/property-detail-page'
import { PropertiesPage } from '@/features/properties/pages/properties-page'
import { AdminLoginPage } from '@/features/auth/pages/admin-login-page'
import { AdminPropertiesPage } from '@/features/admin/pages/admin-properties-page'
import { AdminPropertyFormPage } from '@/features/admin/pages/admin-property-form-page'
import { ProtectedRoute } from '@/features/auth/components/protected-route'
import { ErrorBoundary } from '@/components/error-boundary'
import { PerformanceMonitor } from '@/components/performance-monitor'

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" storageKey="inmobiliaria-theme">
        <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="propiedades" element={<PropertiesPage />} />
          <Route path="propiedades/:id" element={<PropertyDetailPage />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/login" replace />} />
          <Route path="login" element={<AdminLoginPage />} />
          <Route
            path="propiedades"
            element={
              <ProtectedRoute>
                <AdminPropertiesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="propiedades/nueva"
            element={
              <ProtectedRoute>
                <AdminPropertyFormPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="propiedades/:id/editar"
            element={
              <ProtectedRoute>
                <AdminPropertyFormPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
      <Toaster />
      <PerformanceMonitor />
    </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App

