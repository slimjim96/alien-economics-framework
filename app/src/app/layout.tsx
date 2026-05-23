import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Wealth Atlas — Map the Mechanics of Money',
  description:
    'An interactive isometric educational journey through economics, money, and financial systems. Animated concepts for all ages — from fiat currency to behavioral economics.',
  keywords: ['economics', 'financial literacy', 'wealth', 'money', 'investing', 'education', 'interactive'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="atlas-bg text-slate-100 antialiased overflow-hidden h-screen w-screen font-sans">
        {children}
      </body>
    </html>
  )
}
