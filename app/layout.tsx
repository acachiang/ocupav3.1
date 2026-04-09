import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  title: 'OCUPA — Mejores Ciudadanos, Mejores Gobiernos',
  description:
    'Organización ciudadana comprometida con la participación activa, la capacitación cívica y la transformación de nuestra comunidad en Mexicali.',
  keywords: ['ciudadanos', 'participación ciudadana', 'Mexicali', 'organización civil', 'OCUPA'],
  openGraph: {
    title: 'OCUPA — Mejores Ciudadanos, Mejores Gobiernos',
    description:
      'El lugar donde nos unimos y organizamos para trabajar juntos por mejorar nuestra comunidad.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
