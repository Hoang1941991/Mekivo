import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lộ trình học',
}

export default function LearningPathPage() {
  return (
    <section>
      <h1>Lộ trình học</h1>
      <p>Lộ trình học tập của bạn sẽ hiện ở đây.</p>
    </section>
  )
}