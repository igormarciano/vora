'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * Camada de modal renderizada direto no <body> (portal). Dentro da página, um
 * ancestral com transform/animação prendia o `position: fixed` do overlay à área
 * do conteúdo, e o overlay não cobria a tela inteira. Também trava a rolagem do
 * fundo enquanto o modal está aberto.
 */
export function ModalLayer({ children }: { children: React.ReactNode }) {
  const [montado, setMontado] = useState(false)

  useEffect(() => {
    setMontado(true)
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = anterior }
  }, [])

  if (!montado) return null
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">{children}</div>,
    document.body,
  )
}
