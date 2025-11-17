import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Merchant Center Expert | Guia de Deturpação',
  description:
    'Diagnóstico, checklists e plano de ação completo para resolver reprovações por deturpação no Google Merchant Center.',
  openGraph: {
    title: 'Merchant Center Expert',
    description:
      'Construa um plano de ação sólido para resolver deturpação no Merchant Center com diagnósticos guiados e templates prontos.',
    url: 'https://agentic-c90d930e.vercel.app',
    siteName: 'Merchant Center Expert',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Merchant Center Expert',
    description:
      'Ferramentas práticas para resolver deturpação no Google Merchant Center.',
  },
  metadataBase: new URL('https://agentic-c90d930e.vercel.app'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body
        className={`${plusJakarta.variable} font-sans bg-slate-950 text-slate-100`}
      >
        <div className="relative min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(74,111,255,0.18),_transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_rgba(32,44,89,0.55),_rgba(15,23,42,0.95))]" />
          {children}
        </div>
      </body>
    </html>
  )
}
