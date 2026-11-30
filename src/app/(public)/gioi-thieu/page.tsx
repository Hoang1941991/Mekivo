import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Trang chủ',
}

export default function HomePage() {
  return (
    <section>
      <h1>Tự tay lắp robot, tự mình lập trình!</h1>
      <p>Robot mini và IoT cho học sinh cấp 1, cấp 2.</p>
    </section>
  )
}