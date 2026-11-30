import Link from 'next/link'
import type { ReactNode } from 'react'

import SidebarNav from './SidebarNav'

export default function LMSLayout({ children }: { children: ReactNode }) {
  return (
    <div className="lms-layout">
      <aside className="lms-sidebar">
        <Link href="/gioi-thieu">
          <div className="lms-brand">
            <div className="lms-brand-icon">M</div>
            <div>
              <strong>Mekivo Academy</strong>
              <small>NỀN TẢNG HỌC TẬP LMS</small>
            </div>
          </div>
        </Link>

        <div className="sidebar-section">
          <small>HỌC TẬP</small>
          <SidebarNav />
        </div>

        <div className="sidebar-bottom">
          <Link href="/gioi-thieu">← Website giới thiệu</Link>
        </div>
      </aside>

      <div className="lms-main">
        <header className="lms-topbar">
          <div>LMS - Learning Management System</div>

          <div className="lms-user">
            <span>🔔</span>
            <span>H</span>
            <strong>Hoàng</strong>
          </div>
        </header>

        <main className="lms-content">{children}</main>
      </div>
    </div>
  )
}