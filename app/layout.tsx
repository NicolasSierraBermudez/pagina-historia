import './globals.css'
import { ChunkLoadErrorHandler } from '@/components/chunk-load-error-handler'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Eventos Históricos',
  description: 'Busca y explora eventos que marcaron la historia',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <ChunkLoadErrorHandler />
      {children}
    </>
  )
}
