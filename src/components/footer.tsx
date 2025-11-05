export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer 
      className="border-t bg-muted/50"
      role="contentinfo"
      aria-label="Pie de página"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Inmobiliaria. Todos los derechos reservados.
          </p>
          <nav 
            className="flex flex-col items-center gap-2 text-sm text-muted-foreground md:flex-row md:gap-4"
            aria-label="Enlaces del pie de página"
          >
            <a 
              href="#" 
              className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded px-2 py-1"
              aria-label="Página de contacto"
            >
              Contacto
            </a>
            <a 
              href="#" 
              className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded px-2 py-1"
              aria-label="Términos y condiciones"
            >
              Términos
            </a>
            <a 
              href="#" 
              className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded px-2 py-1"
              aria-label="Política de privacidad"
            >
              Privacidad
            </a>
            <span className="text-xs text-muted-foreground">
              Desarrollado por{' '}
              <a
                href="https://botoncreativo.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary hover:text-primary/80 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded px-1 transition-colors"
                aria-label="Visitar sitio web de Botón Creativo (se abre en nueva ventana)"
              >
                Botón Creativo
              </a>
            </span>
          </nav>
        </div>
      </div>
    </footer>
  )
}

