import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import './globals.css'
import { AmplitudeProvider } from '@/components/amplitude-provider'
import { EmailJSProvider } from '@/components/email-js-provider'

export const metadata: Metadata = {
  title: 'Dog Daycare',
  description: 'Created with v0',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <EmailJSProvider>
          <AmplitudeProvider>
            {children}
          </AmplitudeProvider>
        </EmailJSProvider>
        <Toaster
          position="top-right"
          expand={true}
          richColors
          closeButton
        />
        <Analytics />
      </body>
    </html>
  )
}
