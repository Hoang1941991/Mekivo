import type { Metadata } from 'next'

import { RobotHead } from '@/components/common/Icons'

export const metadata: Metadata = {
  title: 'Lịch học',
}

export default function SchedulePage() {
  return (
    <section className="page-simple">
      <div className="mascot-box">
        <RobotHead size={96} wink />
      </div>
      <h1>Lịch học</h1>
      <p>Lịch học của bạn sẽ hiện ở đây.</p>
    </section>
  )
}