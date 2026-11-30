import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bài tập',
}

export default function AssignmentsPage() {
  return (
    <section>
      <h1>Bài tập</h1>
      <p>Danh sách bài tập sẽ hiện ở đây.</p>
    </section>
  )
}