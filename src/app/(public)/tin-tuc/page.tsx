import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tin tức',
}

export default function NewsPage() {
  return (
    <section>
      <h1>Tin tức</h1>
      <p>Các bài viết mới nhất sẽ được hiển thị ở đây.</p>
    </section>
  )
}