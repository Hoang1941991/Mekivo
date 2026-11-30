import type { ReactNode } from 'react'

import Footer from './Footer'
import Header from './Header'

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="public-layout">
      {/* Phần đầu website */}
      <Header />

      {/* Nội dung thay đổi theo từng trang */}
      <main className="page-content">{children}</main>

      {/* Phần cuối website */}
      <Footer />
    </div>
  )
}