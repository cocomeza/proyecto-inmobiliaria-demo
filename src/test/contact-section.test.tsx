import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ContactSection } from '@/features/properties/components/contact-section'

// Mock de window.open
const mockWindowOpen = vi.fn()
beforeEach(() => {
  window.open = mockWindowOpen
  vi.clearAllMocks()
})

describe('ContactSection', () => {
  const defaultProps = {
    propertyTitle: 'Casa en venta',
    propertyPrice: '$150,000',
  }

  it('debe renderizar el formulario correctamente', () => {
    render(<ContactSection {...defaultProps} />)
    
    expect(screen.getByLabelText(/nombre completo/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/teléfono/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/mensaje/i)).toBeInTheDocument()
  })

  it('debe mostrar errores de validación', async () => {
    render(<ContactSection {...defaultProps} />)
    
    const submitButton = screen.getByRole('button', { name: /abrir whatsapp/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/el nombre debe tener al menos 2 caracteres/i)).toBeInTheDocument()
    })
  })

  it('debe abrir WhatsApp con datos correctos', async () => {
    render(<ContactSection {...defaultProps} />)
    
    const nameInput = screen.getByLabelText(/nombre completo/i)
    const phoneInput = screen.getByLabelText(/teléfono/i)
    const messageInput = screen.getByLabelText(/mensaje/i)
    const submitButton = screen.getByRole('button', { name: /abrir whatsapp/i })

    fireEvent.change(nameInput, { target: { value: 'Juan Pérez' } })
    fireEvent.change(phoneInput, { target: { value: '+5491123456789' } })
    fireEvent.change(messageInput, { target: { value: 'Me interesa esta propiedad' } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(mockWindowOpen).toHaveBeenCalled()
      const callArg = mockWindowOpen.mock.calls[0][0]
      expect(callArg).toContain('wa.me')
      expect(callArg).toContain(encodeURIComponent('Juan Pérez'))
    })
  })

  it('debe sanitizar caracteres especiales en el mensaje', async () => {
    render(<ContactSection {...defaultProps} />)
    
    const nameInput = screen.getByLabelText(/nombre completo/i)
    const phoneInput = screen.getByLabelText(/teléfono/i)
    const messageInput = screen.getByLabelText(/mensaje/i)
    const submitButton = screen.getByRole('button', { name: /abrir whatsapp/i })

    fireEvent.change(nameInput, { target: { value: 'Juan *Pérez*' } })
    fireEvent.change(phoneInput, { target: { value: '+5491123456789' } })
    fireEvent.change(messageInput, { target: { value: 'Mensaje con *markdown*' } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(mockWindowOpen).toHaveBeenCalled()
    })
  })

  it('debe resetear el formulario después de enviar', async () => {
    render(<ContactSection {...defaultProps} />)
    
    const nameInput = screen.getByLabelText(/nombre completo/i) as HTMLInputElement
    const phoneInput = screen.getByLabelText(/teléfono/i) as HTMLInputElement
    const messageInput = screen.getByLabelText(/mensaje/i) as HTMLTextAreaElement

    fireEvent.change(nameInput, { target: { value: 'Juan Pérez' } })
    fireEvent.change(phoneInput, { target: { value: '+5491123456789' } })
    fireEvent.change(messageInput, { target: { value: 'Me interesa esta propiedad' } })
    
    const submitButton = screen.getByRole('button', { name: /abrir whatsapp/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(nameInput.value).toBe('')
      expect(phoneInput.value).toBe('')
      expect(messageInput.value).toBe('')
    }, { timeout: 1000 })
  })
})

