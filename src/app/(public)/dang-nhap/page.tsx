import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Đăng nhập',
}

export default function LoginPage() {
  return (
    <section style={{ padding: '48px 5%' }}>
      <h1>Đăng nhập</h1>
      <p>Form đăng nhập thật sẽ hiện ở đây.</p>
      <p>
        <Link className="button button-primary" href="/dashboard">
          Vào trang học tập (tạm thời)
        </Link>
      </p>
    </section>
  )
}