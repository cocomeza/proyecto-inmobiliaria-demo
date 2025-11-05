import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useProperty } from '@/features/properties/hooks/use-properties'
import { createProperty, updateProperty, uploadPropertyImage } from '../api/admin-api'
import { Property } from '@/types/property.types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { useState, useEffect } from 'react'
import { Upload, X } from 'lucide-react'
import { logger } from '@/lib/logger'

const MAX_PRICE = 999999999 // Máximo precio permitido
const MAX_DESCRIPTION_LENGTH = 5000 // Máximo de caracteres en descripción
const MAX_TITLE_LENGTH = 200 // Máximo de caracteres en título
const MAX_IMAGES = 20 // Máximo de imágenes por propiedad
const MAX_IMAGE_SIZE_MB = 10 // Tamaño máximo de imagen en MB
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'] // Tipos de imagen permitidos

const propertySchema = z.object({
  title: z.string()
    .min(3, 'El título debe tener al menos 3 caracteres')
    .max(MAX_TITLE_LENGTH, `El título no puede tener más de ${MAX_TITLE_LENGTH} caracteres`),
  description: z.string()
    .min(10, 'La descripción debe tener al menos 10 caracteres')
    .max(MAX_DESCRIPTION_LENGTH, `La descripción no puede tener más de ${MAX_DESCRIPTION_LENGTH} caracteres`),
  price: z.number()
    .min(0, 'El precio debe ser mayor a 0')
    .max(MAX_PRICE, `El precio no puede ser mayor a ${MAX_PRICE.toLocaleString()}`),
  type: z.enum(['casa', 'apartamento', 'terreno', 'local']),
  status: z.enum(['disponible', 'reservado', 'vendido', 'alquilado']),
  street: z.string()
    .min(3, 'La calle debe tener al menos 3 caracteres')
    .max(200, 'La calle es demasiado larga'),
  betweenStreets: z.string()
    .max(200, 'El campo "entre calles" es demasiado largo')
    .optional(),
  city: z.string()
    .min(2, 'La ciudad debe tener al menos 2 caracteres')
    .max(100, 'La ciudad es demasiado larga'),
  province: z.string()
    .min(2, 'La provincia debe tener al menos 2 caracteres')
    .max(100, 'La provincia es demasiado larga'),
  bedrooms: z.number().min(0).max(50).nullable(),
  bathrooms: z.number().min(0).max(50).nullable(),
  balcon: z.boolean().default(false),
  garage: z.boolean().default(false),
  patio: z.boolean().default(false),
  patio_de_invierno: z.boolean().default(false),
  living: z.boolean().default(false),
  antebano: z.boolean().default(false),
  pisos: z.number().min(1).max(10).nullable(),
  featured: z.boolean().default(false),
})

type PropertyFormData = z.infer<typeof propertySchema>

export function AdminPropertyFormPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const isEdit = !!id

  const { data: property, isLoading: isLoadingProperty } = useProperty(id || '')

  const [images, setImages] = useState<string[]>([])
  const [uploading, setUploading] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<PropertyFormData>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      bedrooms: null,
      bathrooms: null,
      balcon: false,
      garage: false,
      patio: false,
      patio_de_invierno: false,
      living: false,
      antebano: false,
      pisos: null,
      featured: false,
    },
  })

  // Observar el status para mostrar la moneda correcta
  const status = watch('status')
  const currencyLabel = status === 'alquilado' ? '(en pesos argentinos)' : '(en dólares)'
  const pisosValue = watch('pisos')

  // Función para parsear dirección existente en componentes
  const parseAddress = (address: string) => {
    // Intentar parsear direcciones comunes: 
    // "Calle 123, Ciudad, Provincia" o
    // "Calle 123 entre Calle A y Calle B, Ciudad, Provincia"
    const parts = address.split(',').map(p => p.trim())
    
    let street = ''
    let betweenStreets = ''
    let city = ''
    let province = ''
    
    if (parts.length >= 3) {
      // Buscar "entre" en la primera parte (calle)
      const streetPart = parts[0]
      const entreMatch = streetPart.match(/^(.+?)\s+entre\s+(.+)$/i)
      
      if (entreMatch) {
        street = entreMatch[1].trim()
        betweenStreets = entreMatch[2].trim()
      } else {
        street = streetPart
      }
      
      city = parts[1]
      province = parts[2]
    } else if (parts.length === 2) {
      const streetPart = parts[0]
      const entreMatch = streetPart.match(/^(.+?)\s+entre\s+(.+)$/i)
      
      if (entreMatch) {
        street = entreMatch[1].trim()
        betweenStreets = entreMatch[2].trim()
      } else {
        street = streetPart
      }
      
      city = parts[1]
    } else {
      // Si no se puede parsear, buscar "entre" en toda la dirección
      const entreMatch = address.match(/^(.+?)\s+entre\s+(.+)$/i)
      if (entreMatch) {
        street = entreMatch[1].trim()
        betweenStreets = entreMatch[2].trim()
      } else {
        street = address
      }
    }
    
    return {
      street,
      betweenStreets,
      city,
      province,
    }
  }

  // Load existing property data when editing
  useEffect(() => {
    if (isEdit && property && !isLoadingProperty) {
      if (property.images) {
        setImages(property.images)
      }
      const parsedAddress = parseAddress(property.address)
      reset({
        title: property.title,
        description: property.description,
        price: property.price,
        type: property.type,
        status: property.status,
        street: parsedAddress.street,
        betweenStreets: parsedAddress.betweenStreets || '',
        city: parsedAddress.city,
        province: parsedAddress.province,
        bedrooms: property.bedrooms,
        bathrooms: property.bathrooms,
        balcon: property.balcon || false,
        garage: property.garage || false,
        patio: property.patio || false,
        patio_de_invierno: property.patio_de_invierno || false,
        living: property.living || false,
        antebano: property.antebano || false,
        pisos: property.pisos || null,
        featured: property.featured,
      })
    }
  }, [property, isEdit, isLoadingProperty, reset])

  const createMutation = useMutation({
    mutationFn: createProperty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['properties'] })
      toast({
        title: 'Propiedad creada',
        description: 'La propiedad ha sido creada correctamente',
      })
      navigate('/admin/propiedades')
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Error al crear la propiedad',
        variant: 'destructive',
      })
    },
  })

  const updateMutation = useMutation({
    mutationFn: (data: Omit<Property, 'id' | 'created_at'>) => {
      logger.log('🔄 Actualizando propiedad con datos:', data)
      return updateProperty(id!, {
        ...data,
        images,
      })
    },
    onSuccess: (updatedProperty) => {
      logger.log('✅ Propiedad actualizada exitosamente:', updatedProperty)
      // Invalidar todas las queries relacionadas para refrescar los datos
      queryClient.invalidateQueries({ queryKey: ['properties'] })
      queryClient.invalidateQueries({ queryKey: ['property', id] })
      queryClient.invalidateQueries({ queryKey: ['featured-properties'] })
      toast({
        title: 'Propiedad actualizada',
        description: 'La propiedad ha sido actualizada correctamente',
      })
      navigate('/admin/propiedades')
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Error al actualizar la propiedad',
        variant: 'destructive',
      })
    },
  })

  const handleImageUpload = async (file: File) => {
    // Validar límite de imágenes
    if (images.length >= MAX_IMAGES) {
      toast({
        title: 'Límite alcanzado',
        description: `Solo puedes subir un máximo de ${MAX_IMAGES} imágenes por propiedad`,
        variant: 'destructive',
      })
      return
    }

    // Validar tipo de archivo
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      toast({
        title: 'Tipo de archivo inválido',
        description: `Solo se permiten imágenes en formato: ${ALLOWED_IMAGE_TYPES.join(', ')}`,
        variant: 'destructive',
      })
      return
    }

    // Validar tamaño de archivo
    const fileSizeMB = file.size / (1024 * 1024)
    if (fileSizeMB > MAX_IMAGE_SIZE_MB) {
      toast({
        title: 'Archivo demasiado grande',
        description: `El archivo no puede ser mayor a ${MAX_IMAGE_SIZE_MB}MB. Tamaño actual: ${fileSizeMB.toFixed(2)}MB`,
        variant: 'destructive',
      })
      return
    }

    setUploading(true)
    try {
      const url = await uploadPropertyImage(file)
      setImages((prev) => [...prev, url])
      toast({
        title: 'Imagen subida',
        description: 'La imagen se ha subido correctamente',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Error al subir la imagen',
        variant: 'destructive',
      })
    } finally {
      setUploading(false)
    }
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  // Función para combinar dirección completa
  const combineAddress = (street: string, betweenStreets: string | undefined, city: string, province: string): string => {
    let fullStreet = street
    if (betweenStreets && betweenStreets.trim()) {
      fullStreet = `${street} entre ${betweenStreets.trim()}`
    }
    const parts = [fullStreet, city, province].filter(Boolean)
    return parts.join(', ')
  }

  const onSubmit = (data: PropertyFormData) => {
    // Combinar dirección en un solo campo para la BD
    const fullAddress = combineAddress(data.street, data.betweenStreets, data.city, data.province)
    
    // Crear objeto de datos de propiedad sin los campos de dirección individuales
    const { street, betweenStreets, city, province, ...formDataWithoutAddress } = data
    
    // Preparar datos para la base de datos
    const propertyData: any = {
      title: formDataWithoutAddress.title,
      description: formDataWithoutAddress.description,
      price: formDataWithoutAddress.price,
      type: formDataWithoutAddress.type,
      status: formDataWithoutAddress.status,
      address: fullAddress,
      bedrooms: formDataWithoutAddress.bedrooms ?? null,
      bathrooms: formDataWithoutAddress.bathrooms ?? null,
      images,
      featured: formDataWithoutAddress.featured ?? false,
    }

    // Incluir campos nuevos solo si existen en la propiedad (para propiedades existentes)
    // o siempre para nuevas propiedades
    // Si la propiedad tiene estos campos definidos (incluso si son null), significa que existen en BD
    const hasNewFields = property && (
      'balcon' in property || 
      'garage' in property || 
      'patio' in property ||
      'patio_de_invierno' in property ||
      'living' in property ||
      'antebano' in property ||
      'pisos' in property
    )

    if (!isEdit || hasNewFields) {
      // Solo incluir si es nueva propiedad o si los campos ya existen en BD
      propertyData.balcon = formDataWithoutAddress.balcon ?? false
      propertyData.garage = formDataWithoutAddress.garage ?? false
      propertyData.patio = formDataWithoutAddress.patio ?? false
      propertyData.patio_de_invierno = formDataWithoutAddress.patio_de_invierno ?? false
      propertyData.living = formDataWithoutAddress.living ?? false
      propertyData.antebano = formDataWithoutAddress.antebano ?? false
      if (formDataWithoutAddress.pisos !== undefined && formDataWithoutAddress.pisos !== null) {
        propertyData.pisos = formDataWithoutAddress.pisos
      } else if (isEdit && property?.pisos !== undefined) {
        // Si estamos editando y el campo pisos existe en la BD pero no se especificó, mantener el valor actual o null
        propertyData.pisos = property.pisos
      }
    } else {
      // Si es edición y no tiene los campos, mostrar un mensaje
      logger.warn('⚠️ Los campos de características no existen en esta propiedad. Ejecuta el script SQL primero.')
    }

    logger.log('📤 Datos preparados para enviar:', propertyData)
    logger.log('📤 Características booleanas:', {
      balcon: propertyData.balcon,
      garage: propertyData.garage,
      patio: propertyData.patio,
      patio_de_invierno: propertyData.patio_de_invierno,
      living: propertyData.living,
      antebano: propertyData.antebano,
      pisos: propertyData.pisos,
    })

    if (isEdit) {
      updateMutation.mutate(propertyData)
    } else {
      createMutation.mutate(propertyData)
    }
  }

  if (isEdit && isLoadingProperty) {
    return <div>Cargando...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b-2 border-border bg-card px-8 py-6">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold">
            {isEdit ? 'Editar Propiedad' : 'Nueva Propiedad'}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {isEdit ? 'Modifica los datos de la propiedad' : 'Completa el formulario para agregar una nueva propiedad'}
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-8 py-8">

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="title">Título *</Label>
            <Input
              id="title"
              defaultValue={property?.title}
              {...register('title')}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">
              Precio * <span className="text-muted-foreground text-xs font-normal">{currencyLabel || '(selecciona el estado primero)'}</span>
            </Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              defaultValue={property?.price}
              {...register('price', { valueAsNumber: true })}
              placeholder={status === 'alquilado' ? 'Ej: 50000' : 'Ej: 150000'}
            />
            {errors.price && (
              <p className="text-sm text-destructive">{errors.price.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Descripción *</Label>
          <textarea
            id="description"
            className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            defaultValue={property?.description}
            {...register('description')}
          />
          {errors.description && (
            <p className="text-sm text-destructive">{errors.description.message}</p>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="type">Tipo *</Label>
            <Select
              defaultValue={property?.type}
              onValueChange={(value) => setValue('type', value as any)}
            >
              <SelectTrigger id="type">
                <SelectValue placeholder="Seleccionar tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="casa">Casa</SelectItem>
                <SelectItem value="apartamento">Apartamento</SelectItem>
                <SelectItem value="terreno">Terreno</SelectItem>
                <SelectItem value="local">Local</SelectItem>
              </SelectContent>
            </Select>
            {errors.type && (
              <p className="text-sm text-destructive">{errors.type.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Estado *</Label>
            <Select
              defaultValue={property?.status}
              onValueChange={(value) => setValue('status', value as any)}
            >
              <SelectTrigger id="status">
                <SelectValue placeholder="Seleccionar estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="disponible">Disponible</SelectItem>
                <SelectItem value="reservado">Reservado</SelectItem>
                <SelectItem value="vendido">Vendido</SelectItem>
                <SelectItem value="alquilado">Alquilado</SelectItem>
              </SelectContent>
            </Select>
            {errors.status && (
              <p className="text-sm text-destructive">{errors.status.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="text-base font-semibold">Dirección *</Label>
            <p className="text-sm text-muted-foreground mb-4">
              Completa la información para facilitar la geocodificación en el mapa
            </p>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="street">Calle y número *</Label>
            <Input
              id="street"
              placeholder="Ej: Av. Libertador 1234"
              defaultValue={property ? parseAddress(property.address).street : ''}
              {...register('street')}
            />
            {errors.street && (
              <p className="text-sm text-destructive">{errors.street.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="betweenStreets">Entre calles (opcional)</Label>
            <Input
              id="betweenStreets"
              placeholder="Ej: Calle A y Calle B"
              defaultValue={property ? parseAddress(property.address).betweenStreets || '' : ''}
              {...register('betweenStreets')}
            />
            <p className="text-xs text-muted-foreground">
              Especifica entre qué calles se encuentra la propiedad
            </p>
            {errors.betweenStreets && (
              <p className="text-sm text-destructive">{errors.betweenStreets.message}</p>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="city">Ciudad *</Label>
              <Input
                id="city"
                placeholder="Ej: Buenos Aires"
                defaultValue={property ? parseAddress(property.address).city : ''}
                {...register('city')}
              />
              {errors.city && (
                <p className="text-sm text-destructive">{errors.city.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="province">Provincia *</Label>
              <Input
                id="province"
                placeholder="Ej: Buenos Aires"
                defaultValue={property ? parseAddress(property.address).province : ''}
                {...register('province')}
              />
              {errors.province && (
                <p className="text-sm text-destructive">{errors.province.message}</p>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="bedrooms">Habitaciones</Label>
            <Input
              id="bedrooms"
              type="number"
              min="0"
              defaultValue={property?.bedrooms || ''}
              {...register('bedrooms', {
                setValueAs: (v) => (v === '' ? null : parseInt(v, 10)),
              })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bathrooms">Baños</Label>
            <Input
              id="bathrooms"
              type="number"
              min="0"
              defaultValue={property?.bathrooms || ''}
              {...register('bathrooms', {
                setValueAs: (v) => (v === '' ? null : parseInt(v, 10)),
              })}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label className="text-base font-semibold">Características adicionales</Label>
            <p className="text-sm text-muted-foreground mb-4">
              Selecciona las características que tiene la propiedad
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="balcon"
                defaultChecked={property?.balcon || false}
                {...register('balcon')}
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="balcon" className="cursor-pointer text-sm font-normal">
                Balcón
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="garage"
                defaultChecked={property?.garage || false}
                {...register('garage')}
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="garage" className="cursor-pointer text-sm font-normal">
                Garage / Cochera
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="patio"
                defaultChecked={property?.patio || false}
                {...register('patio')}
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="patio" className="cursor-pointer text-sm font-normal">
                Patio
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="patio_de_invierno"
                defaultChecked={property?.patio_de_invierno || false}
                {...register('patio_de_invierno')}
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="patio_de_invierno" className="cursor-pointer text-sm font-normal">
                Patio de invierno
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="living"
                defaultChecked={property?.living || false}
                {...register('living')}
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="living" className="cursor-pointer text-sm font-normal">
                Living
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="antebano"
                defaultChecked={property?.antebano || false}
                {...register('antebano')}
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="antebano" className="cursor-pointer text-sm font-normal">
                Antebaño
              </Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="pisos">Pisos</Label>
            <Select
              value={pisosValue ? String(pisosValue) : 'none'}
              onValueChange={(value) => setValue('pisos', value === 'none' ? null : parseInt(value, 10))}
            >
              <SelectTrigger id="pisos">
                <SelectValue placeholder="Seleccionar cantidad de pisos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No especificar</SelectItem>
                <SelectItem value="1">1 piso</SelectItem>
                <SelectItem value="2">2 pisos</SelectItem>
                <SelectItem value="3">3 pisos</SelectItem>
                <SelectItem value="4">4 pisos</SelectItem>
                <SelectItem value="5">5 pisos</SelectItem>
                <SelectItem value="6">6 pisos</SelectItem>
                <SelectItem value="7">7 pisos</SelectItem>
                <SelectItem value="8">8 pisos</SelectItem>
                <SelectItem value="9">9 pisos</SelectItem>
                <SelectItem value="10">10 pisos</SelectItem>
              </SelectContent>
            </Select>
            {errors.pisos && (
              <p className="text-sm text-destructive">{errors.pisos.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="featured">Destacada</Label>
          <input
            id="featured"
            type="checkbox"
            defaultChecked={property?.featured}
            {...register('featured')}
            className="h-4 w-4"
          />
        </div>

        <div className="space-y-2">
          <Label>Imágenes</Label>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {images.map((url, index) => (
              <div key={index} className="relative group">
                <img
                  src={url}
                  alt={`Imagen ${index + 1}`}
                  className="h-32 w-full rounded-md object-cover"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute right-2 top-2 opacity-0 group-hover:opacity-100"
                  onClick={() => removeImage(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <label className="flex h-32 cursor-pointer items-center justify-center rounded-md border-2 border-dashed border-muted-foreground/25 transition-colors hover:border-primary">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleImageUpload(file)
                }}
                disabled={uploading}
              />
              <div className="text-center">
                <Upload className="mx-auto h-6 w-6 text-muted-foreground" />
                <span className="mt-2 text-sm text-muted-foreground">
                  {uploading ? 'Subiendo...' : 'Subir'}
                </span>
              </div>
            </label>
          </div>
        </div>

        <div className="flex gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/admin/propiedades')}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={createMutation.isPending || updateMutation.isPending}
          >
            {createMutation.isPending || updateMutation.isPending
              ? 'Guardando...'
              : isEdit
                ? 'Actualizar'
                : 'Crear'}
          </Button>
        </div>
      </form>
      </div>
    </div>
  )
}

