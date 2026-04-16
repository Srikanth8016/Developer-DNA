import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import CommandPalette from '@/components/CommandPalette'
import SessionWrapper from '@/components/SessionWrapper'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const viewport: Viewport = {
  themeColor: '#0B0F19',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export const metadata: Metadata = {
  title: 'Code DNA | Developer Analyzer',
  description: 'Quantify your developer skillset utilizing smart data mapping.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Code DNA',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans min-h-screen bg-background relative selection:bg-primary/30 overflow-x-hidden`}>
        <SessionWrapper>
          {/* Background ambient light effects */}
          <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[150px] pointer-events-none z-0"></div>
          <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[150px] pointer-events-none z-0"></div>
          
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            {children}
          </div>
          
          <CommandPalette />
        </SessionWrapper>
      </body>
    </html>
  )
}
