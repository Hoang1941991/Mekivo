import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lớp học',
}

export default function LmsClassroomPage() {
  return (
    <section>
      <h1>Lớp học</h1>
      <p>Danh sách lớp học sẽ hiện ở đây.</p>
    </section>
  )
}