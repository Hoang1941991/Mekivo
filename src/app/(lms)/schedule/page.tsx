import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lịch học',
}

export default function SchedulePage() {
  return (
    <section>
      <h1>Lịch học</h1>
      <p>Lịch học của bạn sẽ hiện ở đây.</p>
    </section>
  )
}