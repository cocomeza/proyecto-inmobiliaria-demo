import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MessageCircle } from 'lucide-react'
import { sanitizeForWhatsApp, isValidPhone } from '@/lib/sanitize'
import { useToast } from '@/hooks/use-toast'
import { logger } from '@/lib/logger'

// Número de WhatsApp - Cambia este número por el tuyo (formato: código de país + número sin +)
// Ejemplo: "5491123456789" para Argentina o "34600123456" para España
const WHATSAPP_NUMBER = '5491123456789' // Cambia esto por tu número de WhatsApp

const contactSchema = z.object({
  name: z.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre es demasiado largo'),
  phone: z.string()
    .min(9, 'Teléfono inválido')
    .max(20, 'Teléfono inválido')
    .refine((val) => isValidPhone(val), {
      message: 'Formato de teléfono inválido. Solo números, espacios y caracteres: +, -, (, )',
    }),
  message: z.string()
    .min(10, 'El mensaje debe tener al menos 10 caracteres')
    .max(500, 'El mensaje es demasiado largo (máximo 500 caracteres)'),
})

type ContactFormData = z.infer<typeof contactSchema>

interface ContactSectionProps {
  propertyTitle: string
  propertyPrice: string
}

export function ContactSection({ propertyTitle, propertyPrice }: ContactSectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = (data: ContactFormData) => {
    setIsSubmitting(true)
    
    try {
      // Sanitizar todos los inputs
      const sanitizedName = sanitizeForWhatsApp(data.name)
      const sanitizedPhone = sanitizeForWhatsApp(data.phone)
      const sanitizedMessage = sanitizeForWhatsApp(data.message)
      const sanitizedTitle = sanitizeForWhatsApp(propertyTitle)
      const sanitizedPrice = sanitizeForWhatsApp(propertyPrice)
      
      // Formatear el mensaje para WhatsApp
      const whatsappMessage = `¡Hola! Me interesa esta propiedad:

🏠 *${sanitizedTitle}*
💰 *${sanitizedPrice}*

👤 *Mi nombre:* ${sanitizedName}
📱 *Mi teléfono:* ${sanitizedPhone}

💬 *Mi mensaje:*
${sanitizedMessage}`

      // Codificar el mensaje para URL
      const encodedMessage = encodeURIComponent(whatsappMessage)
      
      // Crear la URL de WhatsApp
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
      
      // Intentar abrir WhatsApp y verificar si fue bloqueado
      const whatsappWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
      
      if (!whatsappWindow || whatsappWindow.closed || typeof whatsappWindow.closed === 'undefined') {
        // Popup fue bloqueado
        toast({
          title: 'Popup bloqueado',
          description: 'Por favor, permite popups para este sitio o copia el mensaje manualmente',
          variant: 'destructive',
        })
        // Fallback: mostrar URL en consola o copiar al clipboard
        navigator.clipboard.writeText(whatsappUrl).catch(() => {
          // Si no se puede copiar, al menos mostrar el mensaje
          console.log('URL de WhatsApp:', whatsappUrl)
        })
      }
      
      // Resetear el formulario después de un breve delay
      setTimeout(() => {
        reset()
        setIsSubmitting(false)
      }, 500)
    } catch (error) {
      logger.error('Error al abrir WhatsApp:', error)
      toast({
        title: 'Error',
        description: 'Hubo un problema al intentar abrir WhatsApp. Por favor, intenta de nuevo.',
        variant: 'destructive',
      })
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="text-2xl">Contactar sobre esta propiedad</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-6 space-y-2 rounded-lg bg-muted/50 p-4">
          <p className="font-semibold">{propertyTitle}</p>
          <p className="text-lg font-bold text-primary">{propertyPrice}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="name">Nombre completo *</Label>
            <Input
              id="name"
              placeholder="Juan Pérez"
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'name-error' : undefined}
              {...register('name')}
            />
            {errors.name && (
              <p id="name-error" className="text-sm text-destructive" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Tu teléfono *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+34 600 000 000"
              aria-invalid={errors.phone ? 'true' : 'false'}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              {...register('phone')}
            />
            {errors.phone && (
              <p id="phone-error" className="text-sm text-destructive" role="alert">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Mensaje *</Label>
            <textarea
              id="message"
              rows={4}
              className="flex w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-sm ring-offset-background transition-all duration-200 placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:border-primary/50"
              placeholder="Escribe tu mensaje sobre esta propiedad..."
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby={errors.message ? 'message-error' : undefined}
              {...register('message')}
            />
            {errors.message && (
              <p id="message-error" className="text-sm text-destructive" role="alert">
                {errors.message.message}
              </p>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full min-h-[44px]" 
            size="lg" 
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
            <span>{isSubmitting ? 'Abriendo WhatsApp...' : 'Abrir WhatsApp'}</span>
          </Button>
        </form>

        <div className="mt-6 border-t pt-6">
          <div className="flex items-center justify-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
              <MessageCircle className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Contacta por WhatsApp</p>
              <p className="text-xs text-muted-foreground">
                Al hacer clic en "Abrir WhatsApp" se abrirá la conversación
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

