import { useState } from 'react'
import { Share2, Copy, Check, MessageCircle, Facebook, Twitter, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useToast } from '@/hooks/use-toast'
import { formatPrice } from '@/lib/utils'
import { PropertyStatus } from '@/types/database.types'

interface ShareButtonProps {
  property: {
    id: string
    title: string
    price: number
    address: string
    status: PropertyStatus
  }
}

export function ShareButton({ property }: ShareButtonProps) {
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)
  
  const propertyUrl = `${window.location.origin}/propiedades/${property.id}`
  const propertyPrice = formatPrice(property.price, property.status)
  
  const shareText = `🏠 ${property.title}\n💰 ${propertyPrice}\n📍 ${property.address}\n\n${propertyUrl}`
  const whatsappMessage = encodeURIComponent(shareText)
  const emailSubject = encodeURIComponent(`Propiedad: ${property.title}`)
  const emailBody = encodeURIComponent(shareText)
  
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(propertyUrl)
      setCopied(true)
      toast({
        title: 'Enlace copiado',
        description: 'El enlace se ha copiado al portapapeles',
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast({
        title: 'Error',
        description: 'No se pudo copiar el enlace',
        variant: 'destructive',
      })
    }
  }

  const shareWhatsApp = () => {
    const whatsappUrl = `https://wa.me/?text=${whatsappMessage}`
    window.open(whatsappUrl, '_blank')
  }

  const shareFacebook = () => {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(propertyUrl)}`
    window.open(facebookUrl, '_blank', 'width=600,height=400')
  }

  const shareTwitter = () => {
    const twitterText = `${property.title} - ${propertyPrice}`
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(twitterText)}&url=${encodeURIComponent(propertyUrl)}`
    window.open(twitterUrl, '_blank', 'width=600,height=400')
  }

  const shareEmail = () => {
    const emailUrl = `mailto:?subject=${emailSubject}&body=${emailBody}`
    window.location.href = emailUrl
  }

  const shareNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.title,
          text: `${property.title} - ${propertyPrice}`,
          url: propertyUrl,
        })
      } catch (err) {
        // Usuario canceló el compartir
      }
    } else {
      copyToClipboard()
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Share2 className="mr-2 h-4 w-4" />
          Compartir
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={shareNative}>
          <Share2 className="mr-2 h-4 w-4" />
          Compartir (nativo)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={copyToClipboard}>
          {copied ? (
            <>
              <Check className="mr-2 h-4 w-4 text-green-500" />
              Copiado
            </>
          ) : (
            <>
              <Copy className="mr-2 h-4 w-4" />
              Copiar enlace
            </>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareWhatsApp}>
          <MessageCircle className="mr-2 h-4 w-4 text-green-500" />
          WhatsApp
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareFacebook}>
          <Facebook className="mr-2 h-4 w-4 text-blue-500" />
          Facebook
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareTwitter}>
          <Twitter className="mr-2 h-4 w-4 text-blue-400" />
          Twitter
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareEmail}>
          <Mail className="mr-2 h-4 w-4" />
          Email
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

