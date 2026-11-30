import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Khóa học của tôi',
}

export default function MyCoursesPage() {
  return (
    <section>
      <h1>Khóa học của tôi</h1>
      <p>Các khóa học bạn đã ghi danh sẽ hiện ở đây.</p>
    </section>
  )
}