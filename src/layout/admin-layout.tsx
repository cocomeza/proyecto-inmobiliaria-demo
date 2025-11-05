import { Outlet, Link, useLocation, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth-store'
import { Button } from '@/components/ui/button'
import { LogOut, Home, Building2, Shield } from 'lucide-react'

export function AdminLayout() {
  const location = useLocation()
  const { user, signOut } = useAuthStore()
  const isLoginPage = location.pathname === '/admin/login'

  // Si no es la página de login y no hay usuario, no mostrar el sidebar
  if (isLoginPage) {
    return <Outlet />
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r-2 border-border bg-card shadow-lg">
        <div className="flex h-16 items-center border-b-2 border-border px-6 bg-primary/5">
          <Shield className="mr-2 h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold">Admin Panel</h2>
        </div>
        <nav className="p-4 space-y-2">
          <Link
            to="/admin/propiedades"
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
              location.pathname.includes('/admin/propiedades') && !location.pathname.includes('/editar') && !location.pathname.includes('/nueva')
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'hover:bg-accent hover:text-accent-foreground'
            }`}
          >
            <Building2 className="h-4 w-4" />
            Propiedades
          </Link>
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 hover:bg-accent hover:text-accent-foreground"
          >
            <Home className="h-4 w-4" />
            Ver sitio público
          </Link>
        </nav>
        <div className="absolute bottom-0 w-64 border-t-2 border-border bg-muted/30 p-4">
          <div className="mb-2 px-2 text-xs text-muted-foreground">
            {user.email}
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={signOut}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Cerrar sesión
          </Button>
        </div>
      </aside>
      <main className="ml-64 flex-1">
        <Outlet />
      </main>
    </div>
  )
}

