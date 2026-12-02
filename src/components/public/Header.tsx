import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'

import MainNav from './MainNav'

export default function Header() {
  return (
    <header className="site-header">
      {/* KHU VỰC LOGO VÀ TÀI KHOẢN */}
      <div className="header-main">
        <Link className="brand" href="/gioi-thieu" aria-label="STEM EDU – Trang chủ">
          <Image
            src="/images/logo-stemedu.jpg"
            alt="STEM EDU – Khơi nguồn sáng tạo, kiến tạo tương lai"
            width={1280}
            height={461}
            priority
          />
        </Link>

        <div className="auth-actions">
          <Link className="btn btn-outline" href="/dang-nhap">
            Đăng nhập
          </Link>

          <Link className="btn btn-primary" href="/dang-ky">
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
