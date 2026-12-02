import type { Metadata } from 'next'

import { RobotHead } from '@/components/common/Icons'

export const metadata: Metadata = {
  title: 'Lộ trình học',
}

export default function LearningPathPage() {
  return (
    <section className="page-simple">
      <div className="mascot-box">
        <RobotHead size={96} />
      </div>
      <h1>Lộ trình học</h1>
      <p>Lộ trình học tập của bạn sẽ hiện ở đây.</p>
    </section>
  )
}