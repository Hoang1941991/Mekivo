import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import '@/styles/global.css'
import '@/styles/public.css'
import '@/styles/lms.css'

export const metadata: Metadata = {
  title: {
    default: 'Mekivo Academy',
    template: '%s | Mekivo Academy',
  },
  description: 'Robot mini và IoT cho học sinh cấp 1, cấp 2.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}