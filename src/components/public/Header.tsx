import Link from 'next/link'
import { Suspense } from 'react'

import MainNav from './MainNav'

export default function Header() {
  return (
    <header className="site-header">
      {/* KHU VỰC LOGO VÀ TÀI KHOẢN */}
      <div className="header-main">
        <Link className="brand" href="/gioi-thieu">
          <span className="brand-mark">✦</span>

          <span className="brand-name">
            Mekivo <strong>Academy</strong>
          </span>
        </Link>

        <div className="auth-actions">
          {/* TẠM THỜI: vào thẳng LMS, sau này thay bằng đăng nhập thật */}
          <Link className="button button-outline" href="/dashboard">
            Đăng nhập
          </Link>

          <Link className="button button-primary" href="/dang-ky">
            Đăng ký
          </Link>
        </div>
      </div>

      {/* THANH ĐIỀU HƯỚNG */}
      <nav className="main-nav">
        <div className="nav-inner">
          <Suspense fallback={null}>
            <MainNav />
          </Suspense>
        </div>
      </nav>
    </header>
  )
}