import type { Metadata } from 'next'

import { RobotHead } from '@/components/common/Icons'

export const metadata: Metadata = {
  title: 'Tin tức',
}

export default function NewsPage() {
  return (
    <section className="page-simple">
      <div className="mascot-box">
        <RobotHead size={96} wink />
      </div>
      <h1>Tin tức</h1>
      <p>Các bài viết mới nhất sẽ được hiển thị ở đây.</p>
    </section>
  )
}