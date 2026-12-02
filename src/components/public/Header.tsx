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
          <Link className="button button-outline" href="/dang-nhap">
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