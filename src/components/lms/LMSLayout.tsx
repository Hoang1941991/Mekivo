import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { RobotHead } from '@/components/common/Icons'

import SidebarNav from './SidebarNav'

export default function LMSLayout({ children }: { children: ReactNode }) {
  return (
    <div className="lms-layout">
      <aside className="lms-sidebar">
        <Link href="/gioi-thieu" className="lms-brand" aria-label="STEM EDU – Website giới thiệu">
          <Image
            src="/images/logo-stemedu-notag.png"
            alt="STEM EDU"
            width={1264}
            height={482}
            priority
          />
          <small>NỀN TẢNG HỌC TẬP</small>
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
          <div className="lms-topbar-title">Góc học tập STEM EDU</div>

          <div className="lms-user">
            <span className="lms-bell" aria-label="Thông báo">🔔</span>
            <span className="lms-avatar">
              <RobotHead size={34} />
            </span>
            <strong>Hoàng</strong>
          </div>
        </header>

        <main className="lms-content">{children}</main>
      </div>
    </div>
  )
}
