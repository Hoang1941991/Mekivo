import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import LMSLayout from '@/components/lms/LMSLayout'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function Layout({ children }: { children: ReactNode }) {
  return <LMSLayout>{children}</LMSLayout>
}