import React from "react"
import { Inter, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import { AuthProviderWrapper } from '@/components/auth-provider-wrapper'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const dmSans = DM_Sans({ subsets: ["latin"], variable: '--font-dm-sans' });

export const metadata = {
  title: 'ImpactBridge - NGO Fundraising & Community Platform',
  description: 'Connect donors with causes that matter. Transparent fundraising, impact tracking, and community engagement for NGOs worldwide.',
  keywords: ['NGO', 'fundraising', 'donations', 'charity', 'nonprofit', 'volunteer', 'impact'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  generator: 'v0.app'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        <AuthProviderWrapper>
          {children}
          <Toaster position="top-right" richColors />
          <Analytics />
        </AuthProviderWrapper>
      </body>
    </html>
  )
}

