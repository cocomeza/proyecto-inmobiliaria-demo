import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Building2, Moon, Sun } from 'lucide-react'
import { useTheme } from '@/components/ui/theme-provider'

export function Navigation() {
  const { theme, setTheme } = useTheme()

  return (
    <nav 
      className="sticky top-0 z-50 border-b-2 border-border bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80 shadow-sm"
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
          aria-label="Ir al inicio"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10" aria-hidden="true">
            <Building2 className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xl font-bold tracking-tight">Inmobiliaria</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link to="/propiedades">
            <Button 
              variant="ghost" 
              className="font-medium"
              aria-label="Ver todas las propiedades"
            >
              Propiedades
            </Button>
          </Link>
          <Link to="/admin/login">
            <Button 
              variant="ghost" 
              className="font-medium hidden sm:inline-flex"
              aria-label="Acceso de administrador"
            >
              Admin
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            aria-pressed={theme === 'dark'}
            className="rounded-lg min-w-[44px] min-h-[44px]"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5" aria-hidden="true" />
            )}
            <span className="sr-only">{theme === 'dark' ? 'Tema claro' : 'Tema oscuro'}</span>
          </Button>
        </div>
      </div>
    </nav>
  )
}

