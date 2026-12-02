import type { Metadata } from 'next'
import { Baloo_2, Nunito } from 'next/font/google'
import type { ReactNode } from 'react'

import '@/styles/global.css'
import '@/styles/public.css'
import '@/styles/lms.css'
import '@/styles/auth.css'
import '@/styles/responsive.css' // đặt sau cùng để ghi đè đúng thứ tự

// Phông tròn, dễ đọc cho trẻ; có hỗ trợ tiếng Việt
const nunito = Nunito({
  subsets: ['vietnamese', 'latin'],
  weight: ['600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
})

const baloo = Baloo_2({
  subsets: ['vietnamese', 'latin'],
  weight: ['600', '700', '800'],
  variable: '--font-baloo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'STEM EDU – Khơi nguồn sáng tạo, kiến tạo tương lai',
    template: '%s | STEM EDU',
  },
  description:
    'STEM EDU – Robot mini và IoT cho học sinh cấp 1, cấp 2. Khơi nguồn sáng tạo, kiến tạo tương lai.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={`${nunito.variable} ${baloo.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
