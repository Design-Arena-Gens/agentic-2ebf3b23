import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bot Inteligente',
  description: 'Un bot conversacional interactivo',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
