import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { stemIcons } from '@/components/common/Icons'

export const metadata: Metadata = {
  title: 'Trang chủ',
}

const topics = [
  { key: 'science', title: 'Khoa học', text: 'Khám phá thế giới quanh em', color: 'c-blue' },
  { key: 'ai', title: 'Công nghệ & AI', text: 'Lập trình, trí tuệ nhân tạo', color: 'c-green' },
  { key: 'engineering', title: 'Kỹ thuật', text: 'Tự tay lắp robot và IoT', color: 'c-orange' },
  { key: 'math', title: 'Toán học', text: 'Tư duy logic vui nhộn', color: 'c-purple' },
] as const

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div>
            <span className="hero-badge">🚀 Dành cho học sinh cấp 1, cấp 2</span>
            <h1>
              Tự tay lắp <em>robot</em>,<br />
              tự mình lập trình!
            </h1>
            <p>
              Robot mini và IoT giúp các bạn nhỏ học STEM bằng cách chơi, thử và sáng tạo mỗi ngày.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/khoa-hoc">
                Xem khóa học
              </Link>
              <Link className="btn btn-outline" href="/dang-ky">
                Đăng ký học thử
              </Link>
            </div>
          </div>

          <div className="hero-art">
            <Image
              src="/images/logo-stemedu-notag.png"
              alt="Robot STEM EDU giơ ngón cái"
              width={1264}
              height={482}
              priority
            />
          </div>
        </div>

        <div className="hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none">
            <path d="M0 40V18Q180 0 360 14t360 8 360-10 360 8v12z" fill="#f2f8ff" />
          </svg>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Bốn hành tinh STEM của em</h2>
        <p className="section-sub">
          Mỗi môn là một màu, một cuộc phiêu lưu mới cùng robot STEM EDU.
        </p>
        <div className="stem-grid">
          {topics.map((t) => {
            const Icon = stemIcons[t.key]
            return (
              <Link key={t.key} href="/khoa-hoc" className={`stem-card ${t.color}`}>
                <div className="stem-icon">
                  <Icon size={64} />
                </div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}
